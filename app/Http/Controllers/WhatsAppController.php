<?php

namespace App\Http\Controllers;

use App\Models\SocialAccount;
use App\Services\EvolutionApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WhatsAppController extends Controller
{
    public function __construct(protected EvolutionApiService $evolution)
    {
    }

    public function connect(Request $request): JsonResponse
    {
        $user = Auth::user();
        $instanceName = $this->evolution->instanceNameForUser($user->id);
        $forceReset = $request->boolean('reset', false);
        $phone = $request->input('phone');

        $result = $this->evolution->createOrConnectInstance($instanceName, $forceReset, $phone);

        return response()->json([
            'instance_name' => $instanceName,
            ...$result,
        ]);
    }

    public function refreshQr(Request $request): JsonResponse
    {
        $user = Auth::user();
        $instanceName = $this->evolution->instanceNameForUser($user->id);
        $phone = $request->input('phone');

        $result = $this->evolution->fetchFreshQr($instanceName, $phone);

        return response()->json([
            'instance_name' => $instanceName,
            ...$result,
        ]);
    }

    public function status(): JsonResponse
    {
        $user = Auth::user();
        $instanceName = $this->evolution->instanceNameForUser($user->id);
        $state = $this->evolution->getConnectionState($instanceName);

        $channels = [];
        $qrcode = null;

        if ($state['connected'] ?? false) {
            $channels = $this->evolution->fetchNewsletters($instanceName);
        } elseif ($state['exists'] ?? false) {
            $qrData = $this->evolution->fetchFreshQr($instanceName);
            $qrcode = $qrData['qrcode'] ?? null;
        }

        return response()->json([
            'instance_name' => $instanceName,
            'connected' => $state['connected'] ?? false,
            'state' => $state['state'] ?? 'close',
            'qrcode' => $qrcode,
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
        $instanceName = $this->evolution->instanceNameForUser($user->id);

        $resolved = $this->evolution->resolveChannelFromInput($instanceName, $validated['channel_input']);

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
                    'provider' => 'evolution_api',
                    'instance_name' => $instanceName,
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
        $instanceName = $this->evolution->instanceNameForUser($user->id);

        $this->evolution->deleteInstance($instanceName);

        SocialAccount::where('user_id', $user->id)
            ->where('platform', 'whatsapp')
            ->delete();

        return response()->json([
            'message' => 'تم فصل حساب الواتساب وإزالة الجلسة بنجاح',
        ]);
    }
}
