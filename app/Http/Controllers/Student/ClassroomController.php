<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\ClassStudent;
use App\Models\Schedule;
use App\Models\Subject;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassroomController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $classroom = $user->joinedClassrooms()->with('tenant')->get();
        return Inertia::render('Student/Classrooms', [
            'classrooms' => $classroom
        ]);
    }

    public function join(Request $request)
    {
        $request->validate([
            'code' => 'required|string|max:50'
        ]);

        $classroom = Classroom::where('code', strtoupper($request->code))->first();

        if (!$classroom) {
            return redirect()->back()->with(['code', 'Kode kelas tidak ditemukan.']);
        }

        if (!$classroom->is_active) {
            return redirect()->back()->withErrors(['code' => 'Kelas ini sedang tidak aktif / ditutup.']);
        }

        $studentId = $request->user()->id;

        $isAlreadyJoined = ClassStudent::where('classroom_id', $classroom->id)
            ->where('student_id', $studentId)
            ->exists();

        if ($isAlreadyJoined) {
            return redirect()->back()->with('error', 'Anda sudah tergabung di kelas ini.');
        }

        // Masukkan siswa ke kelas
        ClassStudent::create([
            'classroom_id' => $classroom->id,
            'student_id' => $studentId,
        ]);

        return redirect()->back()->with('success', 'Berhasil bergabung ke kelas: ' . $classroom->name);
    }

    public function show(string $id, Request $request)
    {
        $user = $request->user();

        $classroom = $user->joinedClassrooms()
            ->where('classrooms.id', $id)
            ->with(['tenant'])
            ->firstOrFail();

        $subject = Subject::where('classroom_id', $classroom->id)
            ->where('is_active', true)
            ->get();

        $shedules = Schedule::where('classroom_id', $classroom->id)
            ->with('subject')
            ->orderBy('day_of_week', 'asc')
            ->orderBy('start_time', 'asc')
            ->get();

        return Inertia::render('Student/ClassroomDetail', [
            'classroom' => $classroom,
            'subjects' => $subject,
            'schedules' => $shedules
        ]);
    }
}
