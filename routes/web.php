<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Student\AssignmentSubmissionController;
use App\Http\Controllers\Superadmin\SubscriptionPlanController;
use App\Http\Controllers\Superadmin\WaApprovalController;
use App\Http\Controllers\Tenant\AssignmentController;
use App\Http\Controllers\Tenant\ClassroomController;
use App\Http\Controllers\Tenant\MaterialController;
use App\Http\Controllers\Tenant\ScheduleController;
use App\Http\Controllers\Tenant\SubjectController;
use App\Http\Controllers\Superadmin\DashboardController as SuperadminDashboardController;
use App\Http\Controllers\Superadmin\TenantController as SuperadminTenantController;
use App\Http\Controllers\Student\ClassroomController as StudentClassroomController;
use App\Http\Controllers\Student\SubjectController as StudentSubjectController;
use App\Http\Controllers\Tenant\DashboardController as TenantDashboardController;
use App\Http\Controllers\Student\DashboardController as StudentDashboardController;
use App\Http\Controllers\Tenant\SubscriptionController;
use App\Http\Controllers\Tenant\WaGroupController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Halaman Landing Page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// SMART REDIRECT HUB: Setelah login, Breeze akan mengarah ke sini.
Route::get('/dashboard', function () {
    $role = auth()->user()->role;

    return match($role) {
        'superadmin' => redirect()->route('superadmin.dashboard'),
        'tenant'     => redirect()->route('tenant.dashboard'),
        'student'    => redirect()->route('student.dashboard'),
        default      => abort(403),
    };
})->middleware(['auth', 'verified'])->name('dashboard');


// ==========================================
// 1. ROUTING TENANT (GURU / ADMIN KELAS)
// ==========================================
Route::middleware(['auth', 'verified', 'role:tenant'])->prefix('tenant')->name('tenant.')->group(function () {
    Route::get('/dashboard', [TenantDashboardController::class, 'index'])->name('dashboard');

    // CRUD Classroom
    Route::resource('classrooms', ClassroomController::class)->only([
        'index', 'store', 'update', 'destroy', 'show'
    ]);

    Route::delete('/classrooms/{classroom}/students/{student}', [ClassroomController::class, 'kickStudent'])->name('classrooms.students.destroy');

    // CRUD Subject
    Route::resource('subjects', SubjectController::class)->only([
        'store', 'update', 'destroy', 'show'
    ]);
    // CRUD Material
    Route::resource('materials', MaterialController::class)->only([
        'store', 'update', 'destroy'
    ]);
    // CRUD Assignment
    Route::resource('assignments', AssignmentController::class)->only([
        'store', 'update', 'destroy', 'show'
    ]);
    Route::resource('schedules', ScheduleController::class)->only([
        'store', 'update', 'destroy'
    ]);
    Route::resource('wa-groups', WaGroupController::class)->only(['store', 'destroy']);

    Route::get('/schedules', [ScheduleController::class, 'index'])->name('schedules.index');

    // Rute Manual Broadcast WA Materi
    Route::post('/materials/{material}/broadcast', [MaterialController::class, 'broadcast'])->name('materials.broadcast');
    // Rute Manual Broadcast Tugas
    Route::post('/assignments/{assignment}/broadcast', [AssignmentController::class, 'broadcast'])->name('assignments.broadcast');
    Route::get('/my-subscription', [SubscriptionController::class, 'index'])->name('subscription');
});


// ==========================================
// 2. ROUTING STUDENT (MAHASISWA / SISWA)
// ==========================================
Route::middleware(['auth', 'verified', 'role:student'])->prefix('student')->name('student.')->group(function () {
    Route::get('/dashboard', [StudentDashboardController::class, 'index'])->name('dashboard');

    Route::get('/classrooms', [StudentClassroomController::class, 'index'])->name('classrooms.index');
    Route::post('/classrooms/join', [StudentClassroomController::class, 'join'])->name('classrooms.join');
    Route::get('/classrooms/{id}', [StudentClassroomController::class, 'show'])->name('classrooms.show');
    Route::get('/subjects/{id}', [StudentSubjectController::class, 'show'])->name('subjects.show');
    Route::post('/assignments/{assignmentId}/submit', [AssignmentSubmissionController::class, 'store'])->name('assignments.submit');


});


// ==========================================
// 3. ROUTING SUPERADMIN (PEMILIK SAAS)
// ==========================================
Route::middleware(['auth', 'verified', 'role:superadmin'])->prefix('superadmin')->name('superadmin.')->group(function () {
    Route::get('/dashboard', [SuperadminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/tenants', [SuperadminTenantController::class, 'index'])->name('tenants.index');

    Route::get('/wa-approvals', [WaApprovalController::class, 'index'])->name('wa-approvals.index');
    Route::put('/wa-approvals/{waGroup}/approve', [WaApprovalController::class, 'approve'])->name('wa-approvals.approve');
    Route::put('/wa-approvals/{waGroup}/reject', [WaApprovalController::class, 'reject'])->name('wa-approvals.reject');

    Route::resource('subscription-plans', SubscriptionPlanController::class)->except(['create', 'show', 'edit']);

    // Nanti akses validasi transaksi & master package masuk sini
});


// Routing Bawaan Breeze untuk Profile
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
