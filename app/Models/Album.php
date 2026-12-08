<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Album extends Model
{
    public function photos()
    {
        return $this->hasMany(Photo::class);
    }

    protected $fillable = [
        'name',
        'event_date',
        'description',
        'cover_image',
    ];
}
