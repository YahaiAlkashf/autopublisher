<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse|InertiaResponse
    {
        $posts = Post::where('user_id', Auth::id())
            ->withCount('logs')
            ->latest()
            ->get();

        $accounts = SocialAccount::where('user_id', Auth::id())
            ->get(['id', 'platform', 'account_name', 'is_connected']);

        $data = [
            'posts' => $posts,
            'accounts' => $accounts,
        ];

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json($data);
        }

        return Inertia::render('Scheduling', $data);
    }

    public function store(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'string'],
            'media' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:51200'],
            'platforms' => ['required', 'array', 'min:1'],
            'platforms.*' => ['string', 'in:facebook,x,instagram,linkedin,whatsapp,telegram,youtube'],
            'schedule_type' => ['required', 'string', 'in:now,once,recurring'],
            'repeat_interval_minutes' => ['nullable', 'integer', 'min:1'],
            'next_run_at' => ['nullable', 'date'],
        ]);

        $mediaPath = null;
        $mediaType = 'none';

        if ($request->hasFile('media')) {
            $file = $request->file('media');
            $mediaPath = $file->store('posts-media', 'public');
            $mediaType = str_starts_with($file->getMimeType(), 'video/') ? 'video' : 'image';
        }

        $nextRunAt = match ($validated['schedule_type']) {
            'now' => now(),
            'once', 'recurring' => ! empty($validated['next_run_at']) ? $validated['next_run_at'] : now(),
        };

        $post = Post::create([
            'user_id' => Auth::id(),
            'content' => $validated['content'],
            'media_path' => $mediaPath,
            'media_type' => $mediaType,
            'platforms' => $validated['platforms'],
            'schedule_type' => $validated['schedule_type'],
            'repeat_interval_minutes' => $validated['schedule_type'] === 'recurring'
                ? ($validated['repeat_interval_minutes'] ?? 1440)
                : null,
            'next_run_at' => $nextRunAt,
            'status' => 'active',
        ]);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم حفظ المنشور وجدولته بنجاح');
        }

        return response()->json([
            'message' => 'تم حفظ المنشور وجدولته بنجاح',
            'post' => $post,
        ], 201);
    }

    public function update(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        $validated = $request->validate([
            'content' => ['sometimes', 'required', 'string'],
            'media' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:204800'],
            'platforms' => ['sometimes', 'required', 'array', 'min:1'],
            'platforms.*' => ['string', 'in:facebook,x,instagram,linkedin,whatsapp,telegram,youtube'],
            'schedule_type' => ['sometimes', 'required', 'string', 'in:now,once,recurring'],
            'repeat_interval_minutes' => ['nullable', 'integer', 'min:1'],
            'next_run_at' => ['nullable', 'date'],
            'status' => ['sometimes', 'string', 'in:active,paused,published,failed'],
        ]);

        if ($request->hasFile('media')) {
            if ($post->media_path) {
                Storage::disk('public')->delete($post->media_path);
            }
            $file = $request->file('media');
            $validated['media_path'] = $file->store('posts-media', 'public');
            $validated['media_type'] = str_starts_with($file->getMimeType(), 'video/') ? 'video' : 'image';
        }

        if (isset($validated['schedule_type']) && $validated['schedule_type'] === 'now') {
            $validated['next_run_at'] = now();
            $validated['status'] = 'active';
        }

        $post->update($validated);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم تحديث المنشور بنجاح');
        }

        return response()->json([
            'message' => 'تم تحديث المنشور بنجاح',
            'post' => $post->fresh(),
        ]);
    }

    public function toggleStatus(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        $post->update([
            'status' => $post->status === 'active' ? 'paused' : 'active',
        ]);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم تغيير حالة المنشور بنجاح');
        }

        return response()->json([
            'message' => 'تم تغيير حالة المنشور بنجاح',
            'post' => $post->fresh(),
        ]);
    }

    public function publishNow(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        $post->update([
            'next_run_at' => now(),
            'status' => 'active',
        ]);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم جدولة النشر الفوري للآن');
        }

        return response()->json([
            'message' => 'تم جدولة النشر الفوري للآن',
            'post' => $post->fresh(),
        ]);
    }

    public function destroy(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        if ($post->media_path) {
            Storage::disk('public')->delete($post->media_path);
        }

        $post->delete();

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم حذف المنشور بنجاح');
        }

        return response()->json([
            'message' => 'تم حذف المنشور بنجاح',
        ]);
    }
}
