<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vendor extends Model
{
    use HasFactory;

    protected $fillable = [
        'vendor_name',
        'company_name',
        'email',
        'contact_number',
        'business_address',
    ];

    public function quotations()
    {
        return $this->hasMany(Quotation::class);
    }
}
