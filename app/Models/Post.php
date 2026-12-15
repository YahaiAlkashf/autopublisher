<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'content',
        'media_path',
        'media_type',
        'platforms',
        'schedule_type',
        'repeat_interval_minutes',
        'next_run_at',
        'last_published_at',
        'status',
    ];

    protected $appends = [
        'title',
        'media_url',
    ];

    protected function casts(): array
    {
        return [
            'platforms' => 'array',
            'repeat_interval_minutes' => 'integer',
            'next_run_at' => 'datetime',
            'last_published_at' => 'datetime',
        ];
    }

    protected function title(): Attribute
    {
        return Attribute::make(
            get: function () {
                $firstLine = strtok($this->content, "\n") ?: '';
                return Str::limit(trim($firstLine), 65, '...');
            }
        );
    }

    protected function mediaUrl(): Attribute
    {
        return Attribute::make(
            get: function () {
                return $this->media_path ? Storage::disk('public')->url($this->media_path) : null;
            }
        );
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function media(): HasMany
    {
        return $this->hasMany(PostMedia::class)->orderBy('sort_order')->orderBy('id');
    }

    public function logs(): HasMany
    {
        return $this->hasMany(PostLog::class);
    }
}
