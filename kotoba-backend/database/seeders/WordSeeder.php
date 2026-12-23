<?php

namespace Database\Seeders;

use App\Models\Word;
use Illuminate\Database\Seeder;

class WordSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $words = [
            [
                'word' => '学校',
                'reading' => 'がっこう',
                'meaning' => 'sekolah',
                'jlpt_level' => 'N5',
                'word_type' => 'kata benda',
                'sentence' => '毎日学校に行きます。',
                'sentence_translation' => 'Setiap hari saya pergi ke sekolah.',
            ],
            [
                'word' => '食べる',
                'reading' => 'たべる',
                'meaning' => 'makan',
                'jlpt_level' => 'N5',
                'word_type' => 'kata kerja',
                'sentence' => '朝ご飯を食べます。',
                'sentence_translation' => 'Saya makan sarapan.',
                'notes' => 'Kata kerja golongan 2 (ichidan)',
            ],
            [
                'word' => '新しい',
                'reading' => 'あたらしい',
                'meaning' => 'baru',
                'jlpt_level' => 'N5',
                'word_type' => 'kata sifat-i',
                'sentence' => '新しい靴を買いました。',
                'sentence_translation' => 'Saya membeli sepatu baru.',
            ],
            [
                'word' => '静か',
                'reading' => 'しずか',
                'meaning' => 'tenang, sepi',
                'jlpt_level' => 'N5',
                'word_type' => 'kata sifat-na',
                'sentence' => 'この部屋は静かです。',
                'sentence_translation' => 'Kamar ini tenang.',
                'notes' => 'Sebelum kata benda pakai な: 静かな部屋',
            ],
            [
                'word' => 'テレビ',
                'reading' => 'テレビ',
                'meaning' => 'televisi',
                'jlpt_level' => 'N5',
                'word_type' => 'kata benda',
                'sentence' => '夜はテレビを見ます。',
                'sentence_translation' => 'Malam hari saya menonton televisi.',
            ],
            [
                'word' => 'お茶',
                'reading' => 'おちゃ',
                'meaning' => 'teh',
                'jlpt_level' => 'N5',
                'word_type' => 'kata benda',
                'sentence' => 'お茶を飲みませんか。',
                'sentence_translation' => 'Mau minum teh?',
                'notes' => 'お di depan adalah awalan sopan',
            ],
            [
                'word' => 'もう',
                'reading' => 'もう',
                'meaning' => 'sudah',
                'jlpt_level' => 'N5',
                'word_type' => 'kata keterangan',
                'sentence' => 'もう昼ご飯を食べました。',
                'sentence_translation' => 'Saya sudah makan siang.',
            ],
            [
                'word' => '準備',
                'reading' => 'じゅんび',
                'meaning' => 'persiapan',
                'jlpt_level' => 'N4',
                'word_type' => 'kata benda',
                'sentence' => '旅行の準備をしています。',
                'sentence_translation' => 'Saya sedang bersiap untuk perjalanan.',
            ],
            [
                'word' => '急ぐ',
                'reading' => 'いそぐ',
                'meaning' => 'bergegas, buru-buru',
                'jlpt_level' => 'N4',
                'word_type' => 'kata kerja',
                'sentence' => '時間がないから、急ぎましょう。',
                'sentence_translation' => 'Tidak ada waktu, ayo bergegas.',
                'notes' => 'Kata kerja golongan 1 (godan)',
            ],
            [
                'word' => '特別',
                'reading' => 'とくべつ',
                'meaning' => 'istimewa, khusus',
                'jlpt_level' => 'N4',
                'word_type' => 'kata sifat-na',
                'sentence' => '今日は特別な日です。',
                'sentence_translation' => 'Hari ini hari yang istimewa.',
            ],
        ];

        foreach ($words as $word) {
            Word::create($word);
        }
    }
}
