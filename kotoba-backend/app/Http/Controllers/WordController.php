<?php

namespace App\Http\Controllers;

use App\Models\Word;
use Illuminate\Http\Request;

class WordController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Word::query();

        if ($request->filled('level')) {
            $query->where('jlpt_level', $request->query('level'));

        }

        if ($request->filled('q')) {
            $keyword = $request->query('q');

            $query->where(function ($group) use ($keyword) {
                $group->where('word', 'like', "%{$keyword}%")
                    ->orWhere('reading', 'like', "%{$keyword}%")
                    ->orWhere('meaning', 'like', "%{$keyword}%");
            });

        }

        return $query->orderByDesc('id')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $validated = $request->validate($this->rules());

        //

        $word = Word::create($validated);

        return response()->json($word, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Word $word)
    {
        return $word;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Word $word)
    {
        $validated = $request->validate($this->rules());

        $word->update($validated);

        return $word;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Word $word)
    {
        $word->delete();

        return response()->noContent();
    }

    private function rules()
    {
        return [
            'word' => 'required|string|max:50',
            'reading' => 'required|string|max:100',
            'meaning' => 'required|string|max:255',
            'jlpt_level' => 'required|in:N5,N4,N3,N2,N1',
            'word_type' => 'required|string|max:50',
            'sentence' => 'nullable|string',
            'sentence_translation' => 'nullable|string',
            'notes' => 'nullable|string',
        ];
    }
}
