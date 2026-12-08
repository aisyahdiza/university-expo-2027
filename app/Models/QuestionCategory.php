<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class QuestionCategory extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

    /**
     * @return HasMany<QuestionPackage, $this>
     */
    public function packages(): HasMany
    {
        return $this->hasMany(QuestionPackage::class);
    }
}
