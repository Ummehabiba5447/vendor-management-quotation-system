<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\QuotationController;
use App\Http\Controllers\Api\QuotationRequestController;
use App\Http\Controllers\Api\VendorController;
use Illuminate\Support\Facades\Route;

// ============================================
// PUBLIC ROUTES (No authentication required)
// ============================================

// Authentication Routes
Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);

// ============================================
// PROTECTED ROUTES (Authentication required)
// ============================================

Route::middleware('auth:sanctum')->group(function () {
    // Auth Routes
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::post('auth/logout', [AuthController::class, 'logout']);

    // Vendor Management
    Route::apiResource('vendors', VendorController::class);

    // Quotation Requests (the "ask" — create + assign to vendors)
    Route::get('quotation-requests', [QuotationRequestController::class, 'index']);
    Route::post('quotation-requests', [QuotationRequestController::class, 'store']);
    Route::get('quotation-requests/{quotationRequest}', [QuotationRequestController::class, 'show']);

    // Quotations (per-vendor responses — submit + status updates)
    Route::get('quotations', [QuotationController::class, 'index']);
    Route::patch('quotations/{quotation}/submit', [QuotationController::class, 'submit']);
    Route::patch('quotations/{quotation}/status', [QuotationController::class, 'updateStatus']);

    // Dashboard
    Route::get('dashboard/summary', [DashboardController::class, 'summary']);
    Route::get('dashboard/activity', [DashboardController::class, 'activity']);
});
