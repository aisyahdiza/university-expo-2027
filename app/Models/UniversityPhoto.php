<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UniversityPhoto extends Model
{
    public function university()
    {
        return $this->belongsTo(University::class);
    }

    protected $fillable = [
        'university_id',
        'image',
        'caption',
    ];
}
