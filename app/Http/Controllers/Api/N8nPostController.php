<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\PostLog;
use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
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
}