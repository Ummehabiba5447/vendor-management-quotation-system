<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class QuotationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'quotation_request_id' => $this->quotation_request_id,
            'vendor' => [
                'id' => $this->vendor->id,
                'vendor_name' => $this->vendor->vendor_name,
                'company_name' => $this->vendor->company_name,
            ],
            'amount' => $this->amount,
            'submission_date' => $this->submission_date,
            'status' => $this->status,
        ];
    }
}
