<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Setting;
use App\Models\SocialAccount;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PostController extends Controller
{
    protected function getUserTimezone(): string
    {
        return Setting::where('user_id', Auth::id())->value('timezone') ?: 'Africa/Cairo';
    }

    protected function convertScheduleTimeToUtc(?string $dateTime, string $userTimezone): Carbon
    {
        if (empty($dateTime)) {
            return now();
        }

        return Carbon::parse($dateTime, $userTimezone)->setTimezone(config('app.timezone'));
    }

    public function index(Request $request): JsonResponse|InertiaResponse
    {
        $userTimezone = $this->getUserTimezone();

        $posts = Post::where('user_id', Auth::id())
            ->with('media')
            ->withCount('logs')
            ->latest()
            ->get()
            ->map(function (Post $post) use ($userTimezone) {
                $arr = $post->toArray();
                $arr['next_run_local'] = $post->next_run_at
                    ? $post->next_run_at->copy()->setTimezone($userTimezone)->format('Y-m-d H:i')
                    : null;
                $arr['last_published_local'] = $post->last_published_at
                    ? $post->last_published_at->copy()->setTimezone($userTimezone)->format('Y-m-d H:i')
                    : null;
                return $arr;
            });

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

    protected function collectUploadedFiles(Request $request): array
    {
        $files = [];
        if ($request->hasFile('media_files')) {
            $incoming = $request->file('media_files');
            $files = is_array($incoming) ? $incoming : [$incoming];
        }
        if ($request->hasFile('media')) {
            $files[] = $request->file('media');
        }
        return array_filter($files);
    }

    protected function detectFileType($file): string
    {
        return str_starts_with((string) $file->getMimeType(), 'video/') ? 'video' : 'image';
    }

    /**
     * Enforce platform-specific media constraints.
     */
    protected function validatePlatformMediaConstraints(array $platforms, array $mediaTypes): void
    {
        if (in_array('instagram', $platforms, true) && count($mediaTypes) === 0) {
            throw ValidationException::withMessages([
                'media_files' => 'منصة إنستجرام تتطلب إرفاق صورة أو فيديو واحد على الأقل، ولا يمكن نشر نص فقط.',
            ]);
        }

        if (in_array('youtube', $platforms, true) && ! in_array('video', $mediaTypes, true)) {
            throw ValidationException::withMessages([
                'media_files' => 'منصة يوتيوب تتطلب إرفاق ملف فيديو (MP4 / MOV)، ولا تقبل نصوصاً أو صوراً فقط.',
            ]);
        }
    }

    public function store(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'string'],
            'media' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:51200'],
            'media_files' => ['nullable', 'array'],
            'media_files.*' => ['file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:51200'],
            'platforms' => ['required', 'array', 'min:1'],
            'platforms.*' => ['string', 'in:facebook,x,instagram,linkedin,whatsapp,telegram,youtube'],
            'schedule_type' => ['required', 'string', 'in:now,once,recurring'],
            'repeat_interval_minutes' => ['nullable', 'integer', 'min:1'],
            'next_run_at' => ['nullable', 'date'],
        ]);

        $uploadedFiles = $this->collectUploadedFiles($request);
        $mediaTypes = array_map(fn ($f) => $this->detectFileType($f), $uploadedFiles);

        $this->validatePlatformMediaConstraints($validated['platforms'], $mediaTypes);

        $userTimezone = $this->getUserTimezone();

        $nextRunAt = match ($validated['schedule_type']) {
            'now' => now(),
            'once', 'recurring' => $this->convertScheduleTimeToUtc($validated['next_run_at'] ?? null, $userTimezone),
        };

        $post = Post::create([
            'user_id' => Auth::id(),
            'content' => $validated['content'],
            'media_path' => null,
            'media_type' => 'none',
            'platforms' => $validated['platforms'],
            'schedule_type' => $validated['schedule_type'],
            'repeat_interval_minutes' => $validated['schedule_type'] === 'recurring'
                ? ($validated['repeat_interval_minutes'] ?? 1440)
                : null,
            'next_run_at' => $nextRunAt,
            'status' => 'active',
        ]);

        $firstPath = null;
        $firstType = 'none';

        foreach ($uploadedFiles as $index => $file) {
            $path = $file->store('posts-media', 'public');
            $type = $this->detectFileType($file);

            $post->media()->create([
                'file_path' => $path,
                'file_type' => $type,
                'mime_type' => $file->getMimeType(),
                'original_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'sort_order' => $index,
            ]);

            if ($index === 0) {
                $firstPath = $path;
                $firstType = $type;
            }
        }

        if ($firstPath) {
            $post->update([
                'media_path' => $firstPath,
                'media_type' => $firstType,
            ]);
        }

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم حفظ المنشور وجدولته بنجاح');
        }

        return response()->json([
            'message' => 'تم حفظ المنشور وجدولته بنجاح',
            'post' => $post->load('media'),
        ], 201);
    }

    public function update(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        $validated = $request->validate([
            'content' => ['sometimes', 'required', 'string'],
            'media' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:51200'],
            'media_files' => ['nullable', 'array'],
            'media_files.*' => ['file', 'mimes:jpg,jpeg,png,webp,mp4,mov', 'max:51200'],
            'removed_media_ids' => ['nullable', 'array'],
            'removed_media_ids.*' => ['integer'],
            'platforms' => ['sometimes', 'required', 'array', 'min:1'],
            'platforms.*' => ['string', 'in:facebook,x,instagram,linkedin,whatsapp,telegram,youtube'],
            'schedule_type' => ['sometimes', 'required', 'string', 'in:now,once,recurring'],
            'repeat_interval_minutes' => ['nullable', 'integer', 'min:1'],
            'next_run_at' => ['nullable', 'date'],
            'status' => ['sometimes', 'string', 'in:active,paused,published,failed'],
        ]);

        $removedIds = array_map('intval', $validated['removed_media_ids'] ?? []);
        $remainingMedia = $post->media()->whereNotIn('id', $removedIds)->get();
        $uploadedFiles = $this->collectUploadedFiles($request);

        $finalTypes = array_merge(
            $remainingMedia->pluck('file_type')->all(),
            array_map(fn ($f) => $this->detectFileType($f), $uploadedFiles)
        );

        $platforms = $validated['platforms'] ?? $post->platforms ?? [];
        $this->validatePlatformMediaConstraints($platforms, $finalTypes);

        // Delete removed media files
        if (! empty($removedIds)) {
            $toDelete = $post->media()->whereIn('id', $removedIds)->get();
            foreach ($toDelete as $item) {
                Storage::disk('public')->delete($item->file_path);
                $item->delete();
            }
        }

        // Store newly uploaded files
        $nextOrder = ($remainingMedia->max('sort_order') ?? -1) + 1;
        foreach ($uploadedFiles as $file) {
            $path = $file->store('posts-media', 'public');
            $type = $this->detectFileType($file);

            $post->media()->create([
                'file_path' => $path,
                'file_type' => $type,
                'mime_type' => $file->getMimeType(),
                'original_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'sort_order' => $nextOrder++,
            ]);
        }

        $firstMedia = $post->media()->first();
        $validated['media_path'] = $firstMedia?->file_path;
        $validated['media_type'] = $firstMedia?->file_type ?? 'none';

        if (isset($validated['schedule_type']) && $validated['schedule_type'] === 'now') {
            $validated['next_run_at'] = now();
            $validated['status'] = 'active';
        } elseif (! empty($validated['next_run_at'])) {
            $validated['next_run_at'] = $this->convertScheduleTimeToUtc(
                $validated['next_run_at'],
                $this->getUserTimezone()
            );
        }

        unset($validated['media'], $validated['media_files'], $validated['removed_media_ids']);
        $post->update($validated);

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم تحديث المنشور بنجاح');
        }

        return response()->json([
            'message' => 'تم تحديث المنشور بنجاح',
            'post' => $post->fresh('media'),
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
            'post' => $post->fresh('media'),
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
            'post' => $post->fresh('media'),
        ]);
    }

    public function destroy(Request $request, Post $post): JsonResponse|RedirectResponse
    {
        abort_if($post->user_id !== Auth::id(), 403);

        foreach ($post->media as $item) {
            Storage::disk('public')->delete($item->file_path);
        }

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
