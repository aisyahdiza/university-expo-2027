<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    public function package()
    {
        return $this->belongsTo(QuestionPackage::class);
    }

    public function options()
    {
        return $this->hasMany(QuestionOption::class);
    }

    protected $fillable = [
        'question_package_id',
        'content',
        'correct_answer',
        'explanation',
    ];
}
