<?php

use App\Models\University;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use App\Http\Controllers\Admin\UniversityController;
use Illuminate\Support\Facades\Route;

Route::inertia('universities', 'universities')->name('universities');

Route::get('/', fn () => Inertia::render('welcome', [
    'universities' => University::latest()->take(4)->get()->map(fn ($u) => [
        'id' => $u->id,
        'name' => $u->name,
        'address' => $u->address,
        'logo' => $u->logo ? Storage::disk('public')->url($u->logo) : null,
    ]),
]))->name('home');

Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('universities', UniversityController::class);
});

require __DIR__.'/settings.php';
