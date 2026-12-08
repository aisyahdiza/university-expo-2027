<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExpoProfile extends Model
{
    protected $fillable = [
        'name',
        'theme',
        'description',
        'location',
        'start_date',
        'end_date',
        'logo',
        'hero_image',
    ];
}
