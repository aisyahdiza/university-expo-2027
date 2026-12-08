<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class University extends Model
{
    public function photos()
    {
        return $this->hasMany(UniversityPhoto::class);
    }

    protected $fillable = [
        'name',
        'type',
        'address',
        'description',
        'website',
        'registration_url',
        'logo',
    ];
}
