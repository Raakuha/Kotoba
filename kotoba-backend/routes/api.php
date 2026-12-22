<?php


use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WordController;



Route::apiResource('words', WordController::class);