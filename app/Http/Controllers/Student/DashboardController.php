<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // Ambil kelas yang diikuti
        $classrooms = $user->joinedClassrooms()->get();
        $classroomIds = $classrooms->pluck('id');

        // Ambil 5 tugas terdekat yang belum lewat deadline
        $upcomingAssignments = Assignment::whereIn('classroom_id', $classroomIds)
            ->where('deadline', '>=', now())
            ->where('is_active', true)
            ->with(['subject', 'classroom'])
            ->orderBy('deadline', 'asc')
            ->take(5)
            ->get();

        return Inertia::render('Student/Dashboard', [
            'totalClassrooms' => $classrooms->count(),
            'upcomingAssignments' => $upcomingAssignments
        ]);
    }
}
