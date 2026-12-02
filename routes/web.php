<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Website\WebsiteController;

Route::get('/', [WebsiteController::class, 'index'])->name('index');


Route::get('/project_list', [WebsiteController::class, 'project_list'])->name('project_list');

Route::get('/pes_uni_campus', [WebsiteController::class, 'pes_uni_campus'])->name('pes_uni_campus');
Route::get('/courtyard', [WebsiteController::class, 'courtyard'])->name('courtyard');
Route::get('/sjbit_student', [WebsiteController::class, 'sjbit_student'])->name('sjbit_student');
Route::get('/manjeshwar_beach_house', [WebsiteController::class, 'manjeshwar_beach_house'])->name('manjeshwar_beach_house');
Route::get('/cafe', [WebsiteController::class, 'cafe'])->name('cafe');
Route::get('/bgssap', [WebsiteController::class, 'bgssap'])->name('bgssap');
Route::get('/sjbit_institute', [WebsiteController::class, 'sjbit_institute'])->name('sjbit_institute');
Route::get('/convention_center', [WebsiteController::class, 'convention_center'])->name('convention_center');
Route::get('/rajshekar_residence', [WebsiteController::class, 'rajshekar_residence'])->name('rajshekar_residence');


Route::get('/journal', [WebsiteController::class, 'journal'])->name('journal');

Route::get('/journals_list', [WebsiteController::class, 'journals_list'])->name('journals_list');