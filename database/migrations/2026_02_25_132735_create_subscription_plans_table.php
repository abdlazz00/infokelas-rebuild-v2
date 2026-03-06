<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('subscription_plans', function (Blueprint $table) {
            $table->Uuid('id')->primary();
            $table->string('name'); // Contoh: Basic, Pro, Enterprise
            $table->text('description')->nullable();

            // Menggunakan Decimal untuk harga (12 digit total, 2 digit di belakang koma)
            // Mendukung harga hingga Rp 9.999.999.999,99
            $table->decimal('price_monthly', 12, 2)->default(0);
            $table->decimal('price_annually', 12, 2)->default(0);

            // Limitasi Benefit (-1 berarti Unlimited)
            $table->integer('max_classrooms')->default(1);
            $table->integer('max_students')->default(20);
            $table->integer('storage_limit_mb')->default(250);

            // Benefit WhatsApp
            $table->boolean('has_wa_integration')->default(false);
            $table->integer('max_wa_groups')->default(0); // -1 untuk unlimited

            // Status paket
            $table->boolean('is_active')->default(true);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscription_plans');
    }
};
