<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreQuotationRequestRequest;
use App\Http\Resources\QuotationRequestResource;
use App\Models\QuotationRequest;
use Illuminate\Support\Facades\DB;

class QuotationRequestController extends Controller
{
    public function index()
    {
        $requests = QuotationRequest::with('quotations.vendor')
            ->withCount('quotations')
            ->latest()
            ->paginate(15);

        return QuotationRequestResource::collection($requests);
    }

    /**
     * Creates the request, then assigns it to every vendor_id supplied —
     * one `quotations` row per vendor, starting at status "pending".
     */
    public function store(StoreQuotationRequestRequest $request)
    {
        $quotationRequest = DB::transaction(function () use ($request) {
            $qr = QuotationRequest::create($request->only(['title', 'description']));

            $rows = collect($request->input('vendor_ids'))->map(fn ($vendorId) => [
                'quotation_request_id' => $qr->id,
                'vendor_id' => $vendorId,
                'status' => 'pending',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $qr->quotations()->insert($rows->toArray());

            return $qr;
        });

        return new QuotationRequestResource($quotationRequest->load('quotations.vendor'));
    }

    /** Request + every vendor's response — this is the comparison view's data source. */
    public function show(QuotationRequest $quotationRequest)
    {
        return new QuotationRequestResource($quotationRequest->load('quotations.vendor'));
    }
}
