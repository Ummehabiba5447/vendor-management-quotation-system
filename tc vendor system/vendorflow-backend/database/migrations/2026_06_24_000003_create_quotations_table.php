<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quotations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quotation_request_id')->constrained()->onDelete('cascade');
            $table->foreignId('vendor_id')->constrained()->onDelete('cascade');
            $table->decimal('amount', 12, 2)->nullable();      // null until the vendor submits
            $table->date('submission_date')->nullable();        // null until the vendor submits
            $table->enum('status', ['pending', 'submitted', 'approved', 'rejected'])->default('pending');
            $table->timestamps();

            // One response per vendor per request — assigning twice should update, not duplicate.
            $table->unique(['quotation_request_id', 'vendor_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quotations');
    }
};
