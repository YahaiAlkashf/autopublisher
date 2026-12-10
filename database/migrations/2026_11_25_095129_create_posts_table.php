<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->text('content');
            $table->string('media_path')->nullable();
            $table->string('media_type')->default('none');
            $table->json('platforms');
            $table->string('schedule_type')->default('now');
            $table->unsignedInteger('repeat_interval_minutes')->nullable();
            $table->timestamp('next_run_at')->nullable();
            $table->timestamp('last_published_at')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
            $table->index(['status', 'next_run_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};