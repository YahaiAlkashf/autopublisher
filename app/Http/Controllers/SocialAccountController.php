<?php

namespace App\Http\Controllers;

use App\Models\SocialAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SocialAccountController extends Controller
{
    public function index(): JsonResponse
    {
        $accounts = SocialAccount::where('user_id', Auth::id())->get();

        return response()->json([
            'accounts' => $accounts,
        ]);
    }

    public function upsert(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'platform' => ['required', 'string', 'in:facebook,x,instagram,linkedin,whatsapp,telegram,youtube'],
            'account_name' => ['nullable', 'string', 'max:255'],
            'credentials' => ['nullable', 'array'],
            'is_connected' => ['required', 'boolean'],
            'token_expires_at' => ['nullable', 'date'],
        ]);

        $account = SocialAccount::updateOrCreate(
            [
                'user_id' => Auth::id(),
                'platform' => $validated['platform'],
            ],
            [
                'account_name' => $validated['account_name'] ?? null,
                'credentials' => $validated['credentials'] ?? ['status' => 'configured'],
                'is_connected' => $validated['is_connected'],
                'token_expires_at' => $validated['token_expires_at'] ?? null,
            ]
        );

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم حفظ إعدادات المنصة بنجاح');
        }

        return response()->json([
            'message' => 'تم حفظ إعدادات المنصة بنجاح',
            'account' => $account,
        ]);
    }

    public function destroy(Request $request, SocialAccount $socialAccount): JsonResponse|RedirectResponse
    {
        abort_if($socialAccount->user_id !== Auth::id(), 403);

        $socialAccount->delete();

        if ($request->header('X-Inertia')) {
            return redirect()->back()->with('success', 'تم فصل الحساب بنجاح');
        }

        return response()->json([
            'message' => 'تم فصل الحساب بنجاح',
        ]);
    }
}
