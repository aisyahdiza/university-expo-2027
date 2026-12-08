<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuestionCategory extends Model
{
    public function packages()
    {
        return $this->hasMany(QuestionPackage::class);
    }

    protected $fillable = [
        'name',
        'description',
    ];
}
