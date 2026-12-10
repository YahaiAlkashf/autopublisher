<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class EvolutionApiService
{
    protected string $baseUrl;
    protected string $apiKey;

    public function __construct()
    {
        $this->baseUrl = config('services.evolution.url');
        $this->apiKey = config('services.evolution.key');
    }

    protected function client()
    {
        return Http::baseUrl($this->baseUrl)
            ->withHeaders([
                'apikey' => $this->apiKey,
                'Accept' => 'application/json',
            ])
            ->timeout(15);
    }

    public function instanceNameForUser(int $userId): string
    {
        return "autopub_user_{$userId}";
    }

    public function createOrConnectInstance(string $instanceName, bool $forceReset = false, ?string $phoneNumber = null): array
    {
        $instanceInfo = $this->getInstanceInfo($instanceName);

        if (! $forceReset && ($instanceInfo['state'] ?? '') === 'open') {
            return [
                'connected' => true,
                'state' => 'open',
                'qrcode' => null,
            ];
        }

        // Recreate cleanly if forceReset, 401 logout, closed, or stale (> 90 seconds old while not open)
        $has401 = ($instanceInfo['disconnectionReasonCode'] ?? null) === 401;
        $isStale = false;
        if (! empty($instanceInfo['updatedAt'])) {
            try {
                $isStale = Carbon::parse($instanceInfo['updatedAt'])->diffInSeconds(now()) > 90;
            } catch (\Throwable $e) {
                $isStale = true;
            }
        }

        if ($forceReset || $has401 || $isStale || ($instanceInfo['state'] ?? '') === 'close') {
            $this->deleteInstance($instanceName);
            usleep(500000);
            $instanceInfo = ['exists' => false];
        }

        if (! ($instanceInfo['exists'] ?? false)) {
            $payload = [
                'instanceName' => $instanceName,
                'qrcode' => true,
                'integration' => 'WHATSAPP-BAILEYS',
            ];

            if ($phoneNumber) {
                $payload['number'] = preg_replace('/\D+/', '', $phoneNumber);
            }

            $createResp = $this->client()->post('/instance/create', $payload);

            if ($createResp->successful()) {
                $data = $createResp->json();
                $qr = $data['qrcode']['base64'] ?? $data['base64'] ?? null;
                $pairingCode = $data['qrcode']['pairingCode'] ?? $data['pairingCode'] ?? null;

                if ($qr || $pairingCode) {
                    return [
                        'connected' => false,
                        'state' => 'connecting',
                        'qrcode' => $qr,
                        'pairingCode' => $pairingCode,
                        'code' => $data['qrcode']['code'] ?? $data['code'] ?? null,
                    ];
                }
            }
        }

        return $this->fetchFreshQr($instanceName, $phoneNumber);
    }

    public function fetchFreshQr(string $instanceName, ?string $phoneNumber = null): array
    {
        $query = [];
        if ($phoneNumber) {
            $query['number'] = preg_replace('/\D+/', '', $phoneNumber);
        }

        $connectResp = $this->client()->get("/instance/connect/{$instanceName}", $query);

        if ($connectResp->successful()) {
            $data = $connectResp->json();
            $qr = $data['base64'] ?? $data['qrcode']['base64'] ?? null;
            $state = $data['instance']['state'] ?? 'connecting';

            return [
                'connected' => $state === 'open',
                'state' => $state,
                'qrcode' => $qr,
                'pairingCode' => $data['pairingCode'] ?? null,
                'code' => $data['code'] ?? null,
                'count' => $data['count'] ?? null,
            ];
        }

        return [
            'connected' => false,
            'state' => 'error',
            'qrcode' => null,
            'error' => $connectResp->json('message') ?? 'تعذر الاتصال بخادم Evolution API.',
        ];
    }

    public function getInstanceInfo(string $instanceName): array
    {
        try {
            $resp = $this->client()->get('/instance/fetchInstances', [
                'instanceName' => $instanceName,
            ]);

            if ($resp->successful()) {
                $list = $resp->json();
                $item = is_array($list) && isset($list[0]) ? $list[0] : (isset($list['name']) ? $list : null);
                if ($item) {
                    $status = $item['connectionStatus'] ?? 'close';
                    return [
                        'exists' => true,
                        'state' => $status,
                        'connected' => $status === 'open',
                        'disconnectionReasonCode' => $item['disconnectionReasonCode'] ?? null,
                        'updatedAt' => $item['updatedAt'] ?? null,
                    ];
                }
                return ['exists' => false, 'state' => 'not_found', 'connected' => false];
            }
        } catch (\Throwable $e) {
            // fallback
        }

        return $this->getConnectionState($instanceName);
    }

    public function getConnectionState(string $instanceName): array
    {
        try {
            $resp = $this->client()->get("/instance/connectionState/{$instanceName}");

            if ($resp->status() === 404) {
                return ['exists' => false, 'state' => 'not_found', 'connected' => false];
            }

            if ($resp->successful()) {
                $state = $resp->json('instance.state') ?? $resp->json('state') ?? 'close';
                return [
                    'exists' => true,
                    'state' => $state,
                    'connected' => $state === 'open',
                ];
            }
        } catch (\Throwable $e) {
            return [
                'exists' => false,
                'state' => 'error',
                'connected' => false,
                'error' => $e->getMessage(),
            ];
        }

        return ['exists' => false, 'state' => 'close', 'connected' => false];
    }

    public function fetchNewsletters(string $instanceName): array
    {
        $channels = [];

        try {
            $resp = $this->client()->get("/newsletter/fetchAll/{$instanceName}");
            if ($resp->successful()) {
                $items = $resp->json();
                if (is_array($items)) {
                    foreach ($items as $item) {
                        if (isset($item['id']) && str_contains($item['id'], '@newsletter')) {
                            $channels[] = [
                                'jid' => $item['id'],
                                'name' => $item['name'] ?? $item['subject'] ?? $item['id'],
                                'role' => $item['viewer_metadata']['role'] ?? 'SUBSCRIBER',
                                'subscribers' => $item['subscribers'] ?? null,
                            ];
                        }
                    }
                }
            }
        } catch (\Throwable $e) {
            // Fallback gracefully
        }

        return $channels;
    }

    public function resolveChannelFromInput(string $instanceName, string $input): array
    {
        $input = trim($input);

        if (str_ends_with($input, '@newsletter')) {
            return [
                'jid' => $input,
                'name' => $input,
            ];
        }

        // Check if channel exists in findChats
        try {
            $resp = $this->client()->post("/chat/findChats/{$instanceName}", []);
            if ($resp->successful()) {
                $chats = $resp->json();
                if (is_array($chats)) {
                    foreach ($chats as $chat) {
                        $jid = $chat['remoteJid'] ?? $chat['id'] ?? '';
                        if (str_contains($jid, '@newsletter')) {
                            $name = $chat['name'] ?? $chat['pushName'] ?? $jid;
                            if (stripos($name, $input) !== false || stripos($jid, $input) !== false) {
                                return ['jid' => $jid, 'name' => $name];
                            }
                        }
                    }
                }
            }
        } catch (\Throwable $e) {
            // Ignore
        }

        return [
            'error' => 'هذه النسخة من Evolution API لا تدعم استخراج المعرّف من رابط الدعوة تلقائياً. يرجى إدخال معرّف القناة بصيغة 120363xxxxxxxxxx@newsletter مباشرة.',
        ];
    }

    public function deleteInstance(string $instanceName): void
    {
        try {
            $this->client()->delete("/instance/logout/{$instanceName}");
        } catch (\Throwable $e) {
        }

        try {
            $this->client()->delete("/instance/delete/{$instanceName}");
        } catch (\Throwable $e) {
        }
    }
}
