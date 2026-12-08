<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class University extends Model
{
    protected $fillable = [
        'name',
        'type',
        'address',
        'description',
        'website',
        'registration_url',
        'logo',
    ];

    /**
     * @return HasMany<UniversityPhoto, $this>
     */
    public function photos(): HasMany
    {
        return $this->hasMany(UniversityPhoto::class);
    }
}
