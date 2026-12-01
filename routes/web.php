<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Website\WebsiteController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('', [WebsiteController::class, 'index'])->name('index');
Route::get('/project', [WebsiteController::class, 'project'])->name('project');
Route::get('/project_list', [WebsiteController::class, 'project_list'])->name('project_list');
Route::get('/journal', [WebsiteController::class, 'journal'])->name('journal');
Route::get('/journals_list', [WebsiteController::class, 'journals_list'])->name('journals_list');