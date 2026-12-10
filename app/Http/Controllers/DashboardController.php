<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostLog;
use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse|InertiaResponse
    {
        $userId = Auth::id();

        $stats = [
            'total_posts' => Post::where('user_id', $userId)->count(),
            'active_posts' => Post::where('user_id', $userId)->where('status', 'active')->count(),
            'published_posts' => Post::where('user_id', $userId)->where('status', 'published')->count(),
            'paused_posts' => Post::where('user_id', $userId)->where('status', 'paused')->count(),
            'connected_accounts' => SocialAccount::where('user_id', $userId)->where('is_connected', true)->count(),
            'total_accounts' => SocialAccount::where('user_id', $userId)->count(),
        ];

        // Group chart logs by day of week or date
        $chartData = PostLog::whereHas('post', fn ($q) => $q->where('user_id', $userId))
            ->selectRaw('DATE(published_at) as date, status, COUNT(*) as total')
            ->whereNotNull('published_at')
            ->groupBy('date', 'status')
            ->orderBy('date')
            ->get();

        $recentLogs = PostLog::with('post:id,content,media_path,media_type')
            ->whereHas('post', fn ($q) => $q->where('user_id', $userId))
            ->latest('published_at')
            ->take(10)
            ->get();

        $latestPosts = Post::where('user_id', $userId)
            ->withCount('logs')
            ->latest()
            ->take(10)
            ->get();

        $platformAccounts = SocialAccount::where('user_id', $userId)
            ->get(['id', 'platform', 'account_name', 'is_connected']);

        $data = [
            'stats' => $stats,
            'chartData' => $chartData,
            'recentLogs' => $recentLogs,
            'latestPosts' => $latestPosts,
            'platformAccounts' => $platformAccounts,
        ];

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json($data);
        }

        return Inertia::render('Dashboard', $data);
    }
}
