<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $timezone = 'Africa/Cairo';

        if ($user) {
            $timezone = Setting::where('user_id', $user->id)->value('timezone') ?: 'Africa/Cairo';
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user,
                'timezone' => $timezone,
            ],
        ];
    }
}
