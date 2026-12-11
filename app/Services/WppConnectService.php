<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class WppConnectService
{
    protected string $baseUrl;
    protected string $secretKey;

    public function __construct()
    {
        $this->baseUrl = config('services.wppconnect.url');
        $this->secretKey = config('services.wppconnect.secret_key');
    }

    public function sessionNameForUser(int $userId): string
    {
        return "autopub_user_{$userId}";
    }

    public function getToken(string $sessionName, bool $forceNew = false): ?string
    {
        $cacheKey = "wppconnect_token_{$sessionName}";

        if (! $forceNew && Cache::has($cacheKey)) {
            return Cache::get($cacheKey);
        }

        try {
            $resp = Http::baseUrl($this->baseUrl)
                ->timeout(15)
                ->post("/api/{$sessionName}/{$this->secretKey}/generate-token");

            if ($resp->successful()) {
                $token = $resp->json('token');
                if ($token) {
                    Cache::put($cacheKey, $token, now()->addDays(7));
                    return $token;
                }
            }
        } catch (\Throwable $e) {
            return null;
        }

        return null;
    }

    protected function client(string $token)
    {
        return Http::baseUrl($this->baseUrl)
            ->withToken($token)
            ->withHeaders(['Accept' => 'application/json'])
            ->timeout(45);
    }

    public function startOrConnectSession(string $sessionName, bool $forceReset = false): array
    {
        if ($forceReset) {
            $this->closeSession($sessionName);
            usleep(500000);
        }

        $token = $this->getToken($sessionName, $forceReset);
        if (! $token) {
            return [
                'connected' => false,
                'state' => 'error',
                'error' => 'تعذر توليد رمز المصادقة (Token) من خادم WPPConnect.',
            ];
        }

        // Check current status
        $status = $this->getSessionStatus($sessionName, $token);
        if ($status['connected'] ?? false) {
            return [
                'connected' => true,
                'state' => 'CONNECTED',
                'qrcode' => null,
                'token' => $token,
            ];
        }

        // Start session asynchronously (waitQrCode: false) so it returns immediately while Chromium boots
        try {
            $startResp = $this->client($token)->post("/api/{$sessionName}/start-session", [
                'waitQrCode' => false,
            ]);

            if ($startResp->successful()) {
                $data = $startResp->json();
                $state = strtoupper($data['status'] ?? 'QRCODE');

                if ($state === 'CONNECTED') {
                    return [
                        'connected' => true,
                        'state' => 'CONNECTED',
                        'qrcode' => null,
                        'token' => $token,
                    ];
                }

                $qr = $data['qrcode'] ?? null;
                if ($qr) {
                    return [
                        'connected' => false,
                        'state' => $state,
                        'qrcode' => $qr,
                        'token' => $token,
                    ];
                }
            }
        } catch (\Throwable $e) {
            return [
                'connected' => false,
                'state' => 'error',
                'error' => 'تعذر بدء جلسة WPPConnect: ' . $e->getMessage(),
            ];
        }

        // Fallback: fetch qrcode-session
        return $this->fetchQrCode($sessionName, $token);
    }

    public function fetchQrCode(string $sessionName, ?string $token = null): array
    {
        $token = $token ?: $this->getToken($sessionName);
        if (! $token) {
            return ['connected' => false, 'state' => 'error', 'error' => 'Token غير متوفر'];
        }

        try {
            $resp = $this->client($token)->get("/api/{$sessionName}/qrcode-session");

            if ($resp->successful()) {
                $contentType = $resp->header('Content-Type') ?? '';

                if (str_contains($contentType, 'image/png')) {
                    $base64 = 'data:image/png;base64,' . base64_encode($resp->body());
                    return [
                        'connected' => false,
                        'state' => 'QRCODE',
                        'qrcode' => $base64,
                    ];
                }

                $data = $resp->json();
                $state = strtoupper($data['status'] ?? 'QRCODE');
                return [
                    'connected' => $state === 'CONNECTED',
                    'state' => $state,
                    'qrcode' => $data['qrcode'] ?? null,
                ];
            }
        } catch (\Throwable $e) {
            // ignore
        }

        return ['connected' => false, 'state' => 'QRCODE', 'qrcode' => null];
    }

    public function getSessionStatus(string $sessionName, ?string $token = null): array
    {
        $token = $token ?: $this->getToken($sessionName);
        if (! $token) {
            return ['connected' => false, 'state' => 'CLOSED'];
        }

        try {
            $resp = $this->client($token)->get("/api/{$sessionName}/status-session");

            if ($resp->successful()) {
                $data = $resp->json();
                $status = strtoupper($data['status'] ?? 'CLOSED');
                $connected = $status === 'CONNECTED' || ($data['message'] ?? '') === 'Connected';

                return [
                    'connected' => $connected,
                    'state' => $status,
                    'qrcode' => $data['qrcode'] ?? null,
                    'token' => $token,
                ];
            }
        } catch (\Throwable $e) {
            return ['connected' => false, 'state' => 'ERROR', 'error' => $e->getMessage()];
        }

        return ['connected' => false, 'state' => 'CLOSED'];
    }

    public function fetchChannels(string $sessionName, ?string $token = null): array
    {
        $token = $token ?: $this->getToken($sessionName);
        if (! $token) {
            return [];
        }

        $channels = [];

        try {
            $resp = $this->client($token)->post("/api/{$sessionName}/list-chats", []);
            if ($resp->successful()) {
                $chats = $resp->json('response') ?? $resp->json() ?? [];
                if (is_array($chats)) {
                    foreach ($chats as $chat) {
                        $id = $chat['id']['_serialized'] ?? $chat['id'] ?? '';
                        if (is_string($id) && str_contains($id, '@newsletter')) {
                            $channels[] = [
                                'jid' => $id,
                                'name' => $chat['name'] ?? $chat['formattedTitle'] ?? $id,
                            ];
                        }
                    }
                }
            }
        } catch (\Throwable $e) {
            // ignore
        }

        return $channels;
    }

    public function resolveChannelFromInput(string $sessionName, string $input): array
    {
        $input = trim($input);

        if (str_ends_with($input, '@newsletter')) {
            return [
                'jid' => $input,
                'name' => $input,
            ];
        }

        // Try matching from listed channels by name
        $channels = $this->fetchChannels($sessionName);
        foreach ($channels as $ch) {
            if (stripos($ch['name'], $input) !== false || stripos($ch['jid'], $input) !== false) {
                return $ch;
            }
        }

        return [
            'error' => 'يرجى إدخال معرّف القناة بصيغة 120363xxxxxxxxxx@newsletter أو اختيارها من القائمة.',
        ];
    }

    public function closeSession(string $sessionName): void
    {
        $token = $this->getToken($sessionName);
        if (! $token) {
            return;
        }

        try {
            $this->client($token)->post("/api/{$sessionName}/logout-session");
        } catch (\Throwable $e) {
        }

        try {
            $this->client($token)->post("/api/{$sessionName}/close-session");
        } catch (\Throwable $e) {
        }

        Cache::forget("wppconnect_token_{$sessionName}");
    }
}
