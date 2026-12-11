<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class GowaService
{
    protected string $baseUrl;
    protected string $username;
    protected string $password;

    public function __construct()
    {
        $this->baseUrl = config('services.gowa.url');
        $this->username = config('services.gowa.username');
        $this->password = config('services.gowa.password');
    }

    public function deviceIdForUser(int $userId): string
    {
        return "autopub_user_{$userId}";
    }

    protected function baseClient()
    {
        return Http::baseUrl($this->baseUrl)
            ->withBasicAuth($this->username, $this->password)
            ->withHeaders(['Accept' => 'application/json'])
            ->timeout(30);
    }

    protected function client(string $deviceId)
    {
        return $this->baseClient()->withHeaders([
            'X-Device-Id' => $deviceId,
        ]);
    }

    public function ensureDevice(string $deviceId): void
    {
        try {
            $resp = $this->baseClient()->get('/devices');
            $devices = $resp->json('results') ?? [];

            if (is_array($devices)) {
                foreach ($devices as $device) {
                    $existingId = $device['id'] ?? $device['device_id'] ?? null;
                    if ($existingId === $deviceId) {
                        return;
                    }
                }
            }

            $this->baseClient()->post('/devices', [
                'device_id' => $deviceId,
            ]);
        } catch (\Throwable $e) {
            // ignore
        }
    }

    public function getSessionStatus(string $deviceId): array
    {
        $this->ensureDevice($deviceId);

        try {
            $statusResp = $this->client($deviceId)->get('/app/status');
            if ($statusResp->successful()) {
                $results = $statusResp->json('results') ?? [];

                if (is_array($results) && array_key_exists('is_logged_in', $results)) {
                    $isLoggedIn = $results['is_logged_in'] === true;

                    return [
                        'connected' => $isLoggedIn,
                        'state' => $isLoggedIn ? 'CONNECTED' : 'CLOSED',
                        'device_id' => $deviceId,
                        'qrcode' => null,
                    ];
                }
            }

            $resp = $this->client($deviceId)->get('/app/devices');
            if ($resp->successful()) {
                $devices = $resp->json('results') ?? [];
                $firstDevice = is_array($devices) ? ($devices[0]['device'] ?? null) : null;

                if (is_string($firstDevice) && trim($firstDevice) !== '') {
                    return [
                        'connected' => true,
                        'state' => 'CONNECTED',
                        'device_id' => $deviceId,
                        'device' => $firstDevice,
                        'qrcode' => null,
                    ];
                }
            }
        } catch (\Throwable $e) {
            return [
                'connected' => false,
                'state' => 'ERROR',
                'error' => $e->getMessage(),
            ];
        }

        return [
            'connected' => false,
            'state' => 'CLOSED',
            'qrcode' => null,
        ];
    }

    public function startOrConnectSession(string $deviceId, bool $forceReset = false): array
    {
        $this->ensureDevice($deviceId);

        if ($forceReset) {
            $this->closeSession($deviceId);
            usleep(500000);
        }

        $status = $this->getSessionStatus($deviceId);
        if ($status['connected'] ?? false) {
            return $status;
        }

        return $this->fetchQrCode($deviceId);
    }

    public function fetchQrCode(string $deviceId): array
    {
        $this->ensureDevice($deviceId);

        try {
            $resp = $this->client($deviceId)->get('/app/login');
            $data = $resp->json() ?? [];

            if (($data['code'] ?? '') === 'ALREADY_LOGGED_IN') {
                return [
                    'connected' => true,
                    'state' => 'CONNECTED',
                    'qrcode' => null,
                ];
            }

            $qrLink = $data['results']['qr_link'] ?? null;

            if ($qrLink) {
                $path = parse_url($qrLink, PHP_URL_PATH);
                $imgResp = $path
                    ? $this->baseClient()->get($path)
                    : Http::withBasicAuth($this->username, $this->password)->timeout(15)->get($qrLink);

                if ($imgResp->successful()) {
                    return [
                        'connected' => false,
                        'state' => 'QRCODE',
                        'qrcode' => 'data:image/png;base64,' . base64_encode($imgResp->body()),
                    ];
                }
            }

            if (! $resp->successful()) {
                return [
                    'connected' => false,
                    'state' => 'error',
                    'error' => $data['message'] ?? 'تعذر جلب رمز QR من GOWA.',
                ];
            }
        } catch (\Throwable $e) {
            return [
                'connected' => false,
                'state' => 'error',
                'error' => 'تعذر جلب رمز QR من GOWA: ' . $e->getMessage(),
            ];
        }

        return [
            'connected' => false,
            'state' => 'QRCODE',
            'qrcode' => null,
        ];
    }

    public function pairWithPhone(string $deviceId, string $phone): array
    {
        $this->ensureDevice($deviceId);
        $cleanPhone = preg_replace('/\D+/', '', $phone);

        try {
            $resp = $this->client($deviceId)->get('/app/login-with-code', [
                'phone' => $cleanPhone,
            ]);

            $data = $resp->json() ?? [];

            if ($resp->successful() && ! empty($data['results']['pair_code'])) {
                return [
                    'connected' => false,
                    'pair_code' => $data['results']['pair_code'],
                ];
            }

            return [
                'error' => $data['message'] ?? 'تعذر توليد كود الربط بالهاتف.',
            ];
        } catch (\Throwable $e) {
            return [
                'error' => 'تعذر الاتصال بخادم GOWA: ' . $e->getMessage(),
            ];
        }
    }

    public function fetchChannels(string $deviceId): array
    {
        $channels = [];

        try {
            $resp = $this->client($deviceId)->get('/user/my/newsletters');

            if ($resp->successful()) {
                $list = $resp->json('results.data') ?? $resp->json('results') ?? [];

                if (is_array($list)) {
                    foreach ($list as $item) {
                        $id = $item['id'] ?? '';
                        if (is_string($id) && str_contains($id, '@newsletter')) {
                            $name = $item['thread_metadata']['name']['text']
                                ?? $item['name']
                                ?? $id;

                            $channels[] = [
                                'jid' => $id,
                                'name' => $name,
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

    public function resolveChannelFromInput(string $deviceId, string $input): array
    {
        $input = trim($input);

        if (str_ends_with($input, '@newsletter')) {
            return [
                'jid' => $input,
                'name' => $input,
            ];
        }

        $channels = $this->fetchChannels($deviceId);
        foreach ($channels as $ch) {
            if (stripos($ch['name'], $input) !== false || stripos($ch['jid'], $input) !== false) {
                return $ch;
            }
        }

        return [
            'error' => 'يرجى إدخال معرّف القناة بصيغة 120363xxxxxxxxxx@newsletter أو اختيارها من القائمة.',
        ];
    }

    public function closeSession(string $deviceId): void
    {
        try {
            $this->client($deviceId)->get('/app/logout');
        } catch (\Throwable $e) {
            // ignore
        }
    }
}