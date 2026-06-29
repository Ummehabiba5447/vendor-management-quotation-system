<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VendorResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'vendor_name' => $this->vendor_name,
            'company_name' => $this->company_name,
            'email' => $this->email,
            'contact_number' => $this->contact_number,
            'business_address' => $this->business_address,
            'quotations_count' => $this->whenCounted('quotations'),
            'created_at' => $this->created_at,
        ];
    }
}
