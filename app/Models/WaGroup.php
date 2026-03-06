<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WaGroup extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'classroom_id', 'name', 'invite_link', 'jid', 'status'
    ];

    public function classroom()
    {
        return $this->belongsTo(Classroom::class);
    }
}
