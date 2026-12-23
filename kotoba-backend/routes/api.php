<?php

use App\Http\Controllers\WordController;
use Illuminate\Support\Facades\Route;

Route::apiResource('words', WordController::class);
