<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Services\ClassroomService;
use App\Services\SubjectService;
use App\Services\ScheduleService;
use App\Services\TenantSubscriptionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassroomController extends Controller
{
    public function __construct(
        protected ClassroomService $classroomService,
        protected SubjectService $subjectService,
        protected ScheduleService $scheduleService,
        protected TenantSubscriptionService $subscriptionService
    ) {}

    public function index(Request $request)
    {
        $classrooms = $this->classroomService->getTenantClassrooms($request->user()->id);

        return Inertia::render('Tenant/Classrooms', [
            'classrooms' => $classrooms
        ]);
    }

    public function show(string $id)
    {
        $classroom = $this->classroomService->getClassroomById($id);

        $classroom->load('students', 'waGroups');

        $subjects = $this->subjectService->getClassroomSubjects($id);
        $schedules = $this->scheduleService->getClassroomSchedules($id);

        return Inertia::render('Tenant/ClassroomDetail', [
            'classroom' => $classroom,
            'subjects' => $subjects,
            'schedules' => $schedules,
            'students' => $classroom->students,
            'waGroups' => $classroom->waGroups
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:255'
        ]);

        try {
            // 1. Cek Kuota
            $this->subscriptionService->checkClassroomLimit($request->user()->id);

            // 2. EKSEKUSI SIMPAN DATA (INI YANG KEMARIN TERLEWAT)
            $this->classroomService->createClassroom($validate, $request->user()->id);

            // 3. Kembalikan Respon Sukses
            return redirect()->back()->with('success', 'Kelas baru berhasil dibuat!');

        } catch (\Exception $e) {
            // 4. Lempar Error Jika Kuota Penuh
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:255',
            'is_active' => 'boolean',
        ]);

        $this->classroomService->updateClassroom($id, $validate);
        return redirect()->back()->with('success', 'Kelas berhasil diperbarui!');
    }

    public function destroy(string $id)
    {
        $this->classroomService->deleteClassroom($id);
        return redirect()->back()->with('success', 'Kelas berhasil dihapus!');
    }

    public function kickStudent(string $classroomId, string $studentId)
    {
        $classroom = $this->classroomService->getClassroomById($classroomId);
        $classroom->students()->detach($studentId);

        return redirect()->back()->with('success', 'Anggota berhasil dikeluarkan dari kelas.');
    }


}
