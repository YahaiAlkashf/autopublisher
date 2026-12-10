<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyN8nApiKey
{
    public function handle(Request $request, Closure $next): Response
    {
        $configuredKey = config('services.n8n.api_key');
        $providedKey = $request->header('X-N8N-API-KEY') ?: $request->query('api_key');

        if ($configuredKey && $providedKey !== $configuredKey) {
            return response()->json(['message' => 'Unauthorized n8n request.'], 401);
        }

        return $next($request);
    }
}
