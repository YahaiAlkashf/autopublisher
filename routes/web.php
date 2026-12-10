<?php

use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\SocialAccountController;
use App\Http\Controllers\WhatsAppController;
use Illuminate\Support\Facades\Route;

// Redirect root directly to login or dashboard (no public Welcome/Register page)
Route::get('/', function () {
    return auth()->check()
        ? redirect()->route('dashboard')
        : redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Posts & Scheduling
    Route::get('/scheduling', [PostController::class, 'index'])->name('scheduling');
    Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
    Route::match(['put', 'patch', 'post'], '/posts/{post}', [PostController::class, 'update'])->name('posts.update');
    Route::patch('/posts/{post}/toggle', [PostController::class, 'toggleStatus'])->name('posts.toggle');
    Route::patch('/posts/{post}/publish-now', [PostController::class, 'publishNow'])->name('posts.publishNow');
    Route::delete('/posts/{post}', [PostController::class, 'destroy'])->name('posts.destroy');

    // Settings & Social Accounts
    Route::get('/settings', [SettingController::class, 'show'])->name('settings');
    Route::post('/settings', [SettingController::class, 'update'])->name('settings.update');
    Route::get('/social-accounts', [SocialAccountController::class, 'index'])->name('social-accounts.index');
    Route::post('/social-accounts', [SocialAccountController::class, 'upsert'])->name('social-accounts.upsert');
    Route::delete('/social-accounts/{socialAccount}', [SocialAccountController::class, 'destroy'])->name('social-accounts.destroy');

    // WhatsApp Evolution API QR & Channel Binding
    Route::prefix('whatsapp')->name('whatsapp.')->group(function () {
        Route::post('/connect', [WhatsAppController::class, 'connect'])->name('connect');
        Route::get('/refresh-qr', [WhatsAppController::class, 'refreshQr'])->name('refreshQr');
        Route::get('/status', [WhatsAppController::class, 'status'])->name('status');
        Route::post('/channel', [WhatsAppController::class, 'saveChannel'])->name('saveChannel');
        Route::delete('/disconnect', [WhatsAppController::class, 'disconnect'])->name('disconnect');
    });

    // Admin Center (Manage Users)
    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
        Route::post('/users', [AdminUserController::class, 'store'])->name('users.store');
        Route::patch('/users/{user}', [AdminUserController::class, 'update'])->name('users.update');
        Route::patch('/users/{user}/toggle', [AdminUserController::class, 'toggleActive'])->name('users.toggle');
        Route::delete('/users/{user}', [AdminUserController::class, 'destroy'])->name('users.destroy');
    });

    // User Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
