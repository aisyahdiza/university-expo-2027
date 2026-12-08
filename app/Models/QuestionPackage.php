<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuestionPackage extends Model
{
    public function category()
    {
        return $this->belongsTo(QuestionCategory::class);
    }

    public function questions()
    {
        return $this->hasMany(Question::class);
    }

    protected $fillable = [
        'question_category_id',
        'title',
        'description',
        'pdf_file',
    ];
}
