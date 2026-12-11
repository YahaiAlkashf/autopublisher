<?php

return [

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'evolution' => [
        'url' => rtrim(env('EVOLUTION_API_URL', 'http://127.0.0.1:8085'), '/'),
        'key' => env('EVOLUTION_API_KEY', 'autopublisher-evolution-key-2026'),
    ],

    'wppconnect' => [
        'url' => rtrim(env('WPPCONNECT_URL', 'http://127.0.0.1:21465'), '/'),
        'secret_key' => env('WPPCONNECT_SECRET_KEY', 'autopublisher-wpp-secret-2026'),
    ],

    'gowa' => [
        'url' => rtrim(env('GOWA_URL', 'http://127.0.0.1:3000'), '/'),
        'username' => env('GOWA_USERNAME', 'admin'),
        'password' => env('GOWA_PASSWORD', 'autopublisher2026'),
    ],

    'n8n' => [
        'api_key' => env('N8N_API_KEY', 'autopublisher-n8n-secret-2026'),
    ],

];