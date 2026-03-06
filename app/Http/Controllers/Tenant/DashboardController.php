<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Classroom;
use App\Models\Subject;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $tenantId = $request->user()->id; // User Aktif Tenant

        //Ambil ID kelas Milik Aktif Tenant
        $classrooms = Classroom::where('tenant_id', $tenantId)->get();
        $classroomIds = $classrooms->pluck('id');

        //Count Statistik
        $totalClassrooms = $classrooms->count();
        $totalSubjects = Subject::whereIn('classroom_id', $classroomIds)->count();
        $totalAssignments = Assignment::whereIn('classroom_id', $classroomIds)->count();

        $totalStudents = DB::table('class_students')
            ->whereIn('classroom_id', $classroomIds)
            ->distinct('student_id')
            ->count('student_id');

        return Inertia::render('Tenant/Dashboard', [
            'stats' => [
                'classrooms' => $totalClassrooms,
                'students' => $totalStudents,
                'subjects' => $totalSubjects,
                'assignments' => $totalAssignments
            ]
        ]);
    }
}
