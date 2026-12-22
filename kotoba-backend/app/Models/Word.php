<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Word extends Model
{
    protected $fillable = ['word', 'reading', 'meaning', 'jlpt_level', 'word_type', 'sentence', 'sentence_translation', 'notes'];
}
