<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\PostLog;
use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

class N8nPostController extends Controller
{
    public function duePosts(): JsonResponse
    {
        $posts = Post::with('media')
            ->where('status', 'active')
            ->whereNotNull('next_run_at')
            ->where('next_run_at', '<=', now())
            ->orderBy('next_run_at')
            ->get()
            ->map(function (Post $post) {
                $accounts = SocialAccount::where('user_id', $post->user_id)
                    ->whereIn('platform', $post->platforms)
                    ->where('is_connected', true)
                    ->get()
                    ->map(function (SocialAccount $account) {
                        if ($account->platform === 'youtube') {
                            $this->refreshYouTubeTokenIfNeeded($account);
                        }
                        return $account;
                    })
                    ->keyBy('platform');

                $mediaItems = $post->media->map(fn ($m) => [
                    'id' => $m->id,
                    'url' => $m->url,
                    'type' => $m->file_type,
                    'mime_type' => $m->mime_type,
                    'original_name' => $m->original_name,
                ])->values();

                $firstMedia = $mediaItems->first();

                return [
                    'id' => $post->id,
                    'user_id' => $post->user_id,
                    'content' => $post->content,
                    'media_url' => $firstMedia['url'] ?? ($post->media_path ? Storage::disk('public')->url($post->media_path) : null),
                    'media_type' => $firstMedia['type'] ?? $post->media_type,
                    'media_items' => $mediaItems,
                    'platforms' => $post->platforms,
                    'schedule_type' => $post->schedule_type,
                    'repeat_interval_minutes' => $post->repeat_interval_minutes,
                    'accounts' => $accounts,
                ];
            });

        return response()->json([
            'posts' => $posts,
        ]);
    }

    public function reportResult(Request $request, Post $post): JsonResponse
    {
        $validated = $request->validate([
            'results' => ['required', 'array', 'min:1'],
            'results.*.platform' => ['required', 'string'],
            'results.*.status' => ['required', 'string', 'in:success,failed'],
            'results.*.platform_post_id' => ['nullable', 'string'],
            'results.*.error_message' => ['nullable', 'string'],
        ]);

        $now = now();
        $hasSuccess = false;
        $allFailed = true;

        foreach ($validated['results'] as $item) {
            if ($item['status'] === 'success') {
                $hasSuccess = true;
                $allFailed = false;
            }

            PostLog::create([
                'post_id' => $post->id,
                'platform' => $item['platform'],
                'status' => $item['status'],
                'platform_post_id' => $item['platform_post_id'] ?? null,
                'error_message' => $item['error_message'] ?? null,
                'published_at' => $item['status'] === 'success' ? $now : null,
            ]);
        }

        $updateData = [
            'last_published_at' => $hasSuccess ? $now : $post->last_published_at,
        ];

        if ($post->schedule_type === 'recurring') {
            $interval = $post->repeat_interval_minutes ?: 60;
            $updateData['next_run_at'] = $now->copy()->addMinutes($interval);
            $updateData['status'] = 'active';
        } elseif ($allFailed) {
            $updateData['status'] = 'failed';
        } else {
            $updateData['status'] = 'published';
            $updateData['next_run_at'] = null;
        }

        $post->update($updateData);

        return response()->json([
            'message' => 'تم تسجيل نتيجة النشر وتحديث الجدولة',
            'post' => $post->fresh(),
        ]);
    }

    /**
     * Automatically refresh Google OAuth access_token using refresh_token before expiry.
     */
    protected function refreshYouTubeTokenIfNeeded(SocialAccount $account): void
    {
        $creds = $account->credentials ?? [];
        $refreshToken = $creds['refresh_token'] ?? null;
        $clientId = $creds['client_id'] ?? null;
        $clientSecret = $creds['client_secret'] ?? null;

        if (! $refreshToken || ! $clientId || ! $clientSecret) {
            return;
        }

        // Skip refresh if current token is still valid for at least 5 minutes
        if (
            ! empty($creds['access_token'])
            && $account->token_expires_at
            && $account->token_expires_at->gt(now()->addMinutes(5))
        ) {
            return;
        }

        try {
            $resp = Http::asForm()
                ->timeout(10)
                ->post('https://oauth2.googleapis.com/token', [
                    'client_id' => $clientId,
                    'client_secret' => $clientSecret,
                    'refresh_token' => $refreshToken,
                    'grant_type' => 'refresh_token',
                ]);

            if ($resp->successful()) {
                $data = $resp->json();
                if (! empty($data['access_token'])) {
                    $creds['access_token'] = $data['access_token'];
                    $expiresIn = (int) ($data['expires_in'] ?? 3600);

                    $account->update([
                        'credentials' => $creds,
                        'token_expires_at' => now()->addSeconds($expiresIn),
                    ]);
                }
            }
        } catch (\Throwable $e) {
            // Keep existing token if refresh fails transiently
        }
    }
}