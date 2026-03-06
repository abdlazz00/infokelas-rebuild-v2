<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Subject;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubjectController extends Controller
{
    public function show(string $id, Request $request)
    {
        $studentId = $request->user()->id;

        $subject = Subject::with(['classroom', 'materials'])->findOrFail($id);

        $isEnrolled = $request->user()->joinedClassrooms()
            ->where('classrooms.id', $subject->classroom_id)
            ->exists();

        if (!$isEnrolled) {
            abort(403, 'Akses Ditolak. Anda tidak terdaftar di kelas ini.');
        }

        $assignments = $subject->assignments()
            ->with(['submissions' => function ($query) use ($studentId) {
                $query->where('student_id', $studentId);
            }])
            ->orderBy('deadline', 'asc')
            ->get();

        return Inertia::render('Student/SubjectDetail', [
            'subject' => $subject,
            'classroom' => $subject->classroom,
            'materials' => $subject->materials,
            'assignments' => $assignments,
        ]);
    }
}
