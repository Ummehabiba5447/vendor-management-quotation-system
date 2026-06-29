<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quotation extends Model
{
    use HasFactory;

    protected $fillable = [
        'quotation_request_id',
        'vendor_id',
        'amount',
        'submission_date',
        'status',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'submission_date' => 'date',
    ];

    public function quotationRequest()
    {
        return $this->belongsTo(QuotationRequest::class);
    }

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
