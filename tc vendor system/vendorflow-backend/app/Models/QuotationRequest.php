<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuotationRequest extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'description'];

    public function quotations()
    {
        return $this->hasMany(Quotation::class);
    }

    /**
     * The lowest-amount submitted response — used to highlight the
     * best quote on the comparison view.
     */
    public function bestQuotation()
    {
        return $this->quotations()
            ->whereNotNull('amount')
            ->orderBy('amount')
            ->first();
    }
}
