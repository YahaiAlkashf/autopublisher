<?php

use App\Http\Controllers\Api\N8nPostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// n8n and automation integration endpoints (protected by X-N8N-API-KEY)
Route::middleware('n8n.auth')->prefix('n8n')->group(function () {
    Route::get('/due-posts', [N8nPostController::class, 'duePosts'])->name('api.n8n.duePosts');
    Route::post('/posts/{post}/report', [N8nPostController::class, 'reportResult'])->name('api.n8n.reportResult');
});
