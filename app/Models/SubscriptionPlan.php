<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SubscriptionPlan extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'name',
        'description',
        'price_monthly',
        'price_annually',
        'max_classrooms',
        'max_students',
        'storage_limit_mb',
        'has_wa_integration',
        'max_wa_groups',
        'is_active',
    ];

    protected $casts = [
        'price_monthly' => 'decimal:2',
        'price_annually' => 'decimal:2',
        'has_wa_integration' => 'boolean',
        'is_active' => 'boolean',
    ];
}
