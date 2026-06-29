<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quotation;
use App\Models\Vendor;

class DashboardController extends Controller
{
    public function summary()
    {
        return response()->json([
            'total_vendors' => Vendor::count(),
            'active_quotations' => Quotation::whereIn('status', ['pending', 'submitted'])->count(),
            'pending_quotations' => Quotation::where('status', 'pending')->count(),
            'approved_quotations' => Quotation::where('status', 'approved')->count(),
        ]);
    }

    /** Latest 10 events across vendors + quotations, newest first. */
    public function activity()
    {
        $vendorEvents = Vendor::latest()->take(10)->get()->map(fn ($v) => [
            'type' => 'vendor_added',
            'text' => "New vendor {$v->vendor_name} was added",
            'at' => $v->created_at,
        ]);

        $quotationEvents = Quotation::with('vendor', 'quotationRequest')
            ->latest('updated_at')
            ->take(10)
            ->get()
            ->map(fn ($q) => [
                'type' => 'quotation_' . $q->status,
                'text' => match ($q->status) {
                    'submitted' => "{$q->vendor->vendor_name} submitted a quote for \"{$q->quotationRequest->title}\"",
                    'approved' => "\"{$q->quotationRequest->title}\" was approved for {$q->vendor->vendor_name}",
                    'rejected' => "\"{$q->quotationRequest->title}\" was rejected for {$q->vendor->vendor_name}",
                    default => "{$q->vendor->vendor_name} was assigned to \"{$q->quotationRequest->title}\"",
                },
                'at' => $q->updated_at,
            ]);

        $activity = $vendorEvents->concat($quotationEvents)
            ->sortByDesc('at')
            ->take(10)
            ->values();

        return response()->json($activity);
    }
}
