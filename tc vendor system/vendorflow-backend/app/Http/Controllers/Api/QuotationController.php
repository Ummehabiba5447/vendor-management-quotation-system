<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SubmitQuotationRequest;
use App\Http\Requests\UpdateQuotationStatusRequest;
use App\Http\Resources\QuotationResource;
use App\Models\Quotation;
use Illuminate\Http\Request;

class QuotationController extends Controller
{
    /** All vendor responses across every request — the "quotation history" view. */
    public function index(Request $request)
    {
        $query = Quotation::with(['vendor', 'quotationRequest']);

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        $quotations = $query->latest()->paginate($request->query('per_page', 15));

        return QuotationResource::collection($quotations);
    }

    /** Vendor submits their amount — moves status pending -> submitted. */
    public function submit(SubmitQuotationRequest $request, Quotation $quotation)
    {
        $quotation->update([
            'amount' => $request->validated('amount'),
            'submission_date' => $request->validated('submission_date'),
            'status' => 'submitted',
        ]);

        return new QuotationResource($quotation->load('vendor'));
    }

    /** Admin approves or rejects after comparing — only valid once a vendor has submitted. */
    public function updateStatus(UpdateQuotationStatusRequest $request, Quotation $quotation)
    {
        if ($quotation->status === 'pending') {
            return response()->json(
                ['message' => 'Cannot approve or reject a quotation that has not been submitted yet.'],
                422
            );
        }

        $quotation->update(['status' => $request->validated('status')]);

        return new QuotationResource($quotation->load('vendor'));
    }
}
