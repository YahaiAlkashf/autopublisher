<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class SettingController extends Controller
{
    public function show(Request $request): JsonResponse|InertiaResponse
    {
        $userId = Auth::id();

        $setting = Setting::firstOrCreate(
            ['user_id' => $userId],
            [
                'timezone' => 'Africa/Cairo',
                'notify_on_publish' => true,
                'webhook_secret' => Str::random(40),
            ]
        );

        $accounts = SocialAccount::where('user_id', $userId)->get();

        $data = [
            'setting' => $setting,
            'accounts' => $accounts,
        ];

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json($data);
        }

        return Inertia::render('Settings', $data);
    }

    public function update(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'timezone' => ['required', 'string', 'timezone:all'],
            'notify_on_publish' => ['required', 'boolean'],
            'regenerate_secret' => ['nullable', 'boolean'],
        ]);

        $setting = Setting::firstOrCreate(['user_id' => Auth::id()]);

        $data = [
            'timezone' => $validated['timezone'],
            'notify_on_publish' => $validated['notify_on_publish'],
        ];

        if (! empty($validated['regenerate_secret'])) {
            $data['webhook_secret'] = Str::random(40);
        }

        $setting->update($data);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم حفظ الإعدادات بنجاح');
        }

        return response()->json([
            'message' => 'تم حفظ الإعدادات بنجاح',
            'setting' => $setting->fresh(),
        ]);
    }
}
