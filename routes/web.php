<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    $user = auth()->user();
    if ($user->role === 'admin') {
        return redirect()->route('admin.dashboard');
    }
    return redirect()->route('branch.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Admin Routes
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');
    Route::resource('products', App\Http\Controllers\Admin\ProductController::class);
    Route::resource('branches', App\Http\Controllers\Admin\BranchController::class);
    Route::post('/branches/{branch}/add-stock', [App\Http\Controllers\Admin\BranchController::class, 'addStock'])->name('branches.add-stock');
    Route::get('/restock', [App\Http\Controllers\Admin\RestockController::class, 'index'])->name('restock.index');
    Route::post('/restock/{request}/approve', [App\Http\Controllers\Admin\RestockController::class, 'approve'])->name('restock.approve');
    Route::post('/restock/{request}/reject', [App\Http\Controllers\Admin\RestockController::class, 'reject'])->name('restock.reject');
});

// Branch Routes
Route::middleware(['auth', 'role:branch'])->prefix('branch')->name('branch.')->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\Branch\DashboardController::class, 'index'])->name('dashboard');
    Route::get('/restock', [App\Http\Controllers\Branch\RestockController::class, 'index'])->name('restock.index');
    Route::post('/restock', [App\Http\Controllers\Branch\RestockController::class, 'store'])->name('restock.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
