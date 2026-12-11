<?php

namespace App\Http\Controllers;

use App\Models\SocialAccount;
use App\Services\GowaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WhatsAppController extends Controller
{
    public function __construct(protected GowaService $gowa)
    {
    }

    public function connect(Request $request): JsonResponse
    {
        $deviceId = $this->gowa->deviceIdForUser(Auth::id());
        $forceReset = $request->boolean('reset', false);

        if ($request->filled('phone')) {
            if ($forceReset) {
                $this->gowa->closeSession($deviceId);
                usleep(500000);
            }

            $result = $this->gowa->pairWithPhone($deviceId, $request->string('phone')->toString());

            if (isset($result['error'])) {
                return response()->json([
                    'session_name' => $deviceId,
                    'connected' => false,
                    'error' => $result['error'],
                ], 422);
            }

            return response()->json([
                'session_name' => $deviceId,
                'connected' => false,
                'pairingCode' => $result['pair_code'] ?? null,
            ]);
        }

        $result = $this->gowa->startOrConnectSession($deviceId, $forceReset);

        return response()->json([
            'session_name' => $deviceId,
            ...$result,
        ]);
    }

    public function refreshQr(): JsonResponse
    {
        $deviceId = $this->gowa->deviceIdForUser(Auth::id());
        $result = $this->gowa->fetchQrCode($deviceId);

        return response()->json([
            'session_name' => $deviceId,
            ...$result,
        ]);
    }

    public function pairCode(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'phone' => ['required', 'string'],
        ]);

        $deviceId = $this->gowa->deviceIdForUser(Auth::id());
        $result = $this->gowa->pairWithPhone($deviceId, $validated['phone']);

        if (isset($result['error'])) {
            return response()->json(['message' => $result['error']], 422);
        }

        return response()->json($result);
    }

    public function status(): JsonResponse
    {
        $deviceId = $this->gowa->deviceIdForUser(Auth::id());
        $status = $this->gowa->getSessionStatus($deviceId);
        $channels = [];

        if ($status['connected'] ?? false) {
            $channels = $this->gowa->fetchChannels($deviceId);
        }

        return response()->json([
            'session_name' => $deviceId,
            'connected' => $status['connected'] ?? false,
            'state' => $status['state'] ?? 'CLOSED',
            'qrcode' => $status['qrcode'] ?? null,
            'channels' => $channels,
        ]);
    }

    public function saveChannel(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'channel_input' => ['required', 'string'],
            'channel_name' => ['nullable', 'string', 'max:255'],
        ]);

        $user = Auth::user();
        $deviceId = $this->gowa->deviceIdForUser($user->id);
        $resolved = $this->gowa->resolveChannelFromInput($deviceId, $validated['channel_input']);

        if (isset($resolved['error'])) {
            return response()->json(['message' => $resolved['error']], 422);
        }

        $channelName = $validated['channel_name'] ?: ($resolved['name'] ?? $resolved['jid']);

        $account = SocialAccount::updateOrCreate(
            [
                'user_id' => $user->id,
                'platform' => 'whatsapp',
            ],
            [
                'account_name' => $channelName,
                'credentials' => [
                    'provider' => 'gowa',
                    'device_id' => $deviceId,
                    'channel_jid' => $resolved['jid'],
                    'channel_name' => $channelName,
                ],
                'is_connected' => true,
            ]
        );

        return response()->json([
            'message' => 'تم ربط قناة الواتساب بنجاح',
            'account' => $account,
        ]);
    }

    public function disconnect(): JsonResponse
    {
        $user = Auth::user();
        $deviceId = $this->gowa->deviceIdForUser($user->id);

        $this->gowa->closeSession($deviceId);

        SocialAccount::where('user_id', $user->id)
            ->where('platform', 'whatsapp')
            ->delete();

        return response()->json([
            'message' => 'تم فصل حساب الواتساب وإغلاق الجلسة بنجاح',
        ]);
    }
}