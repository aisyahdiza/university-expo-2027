<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Timeline extends Model
{
    protected $fillable = [
        'name',
        'date',
        'start_time',
        'end_time',
        'description',
    ];
}
