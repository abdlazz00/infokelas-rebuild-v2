<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Services\SubjectService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubjectController extends Controller
{
    public function __construct(
        protected SubjectService $subjectService
    ) {}

    public function show(string $id)
    {
        $subject = $this->subjectService->getSubjectById($id);

        // Load relasi beserta waGroups khusus yang sudah disetujui (approved)
        $subject->load([
            'classroom.waGroups' => function ($query) {
                $query->where('status', 'approved');
            },
            'materials',
            'assignments'
        ]);

        return Inertia::render('Tenant/SubjectDetail', [
            'subject' => $subject,
            'classroom' => $subject->classroom,
            'materials' => $subject->materials,
            'assignments' => $subject->assignments,
            // Kirim data waGroups yang sudah difilter ke React
            'waGroups' => $subject->classroom->waGroups
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'classroom_id' => 'required|uuid|exists:classrooms,id',
            'name' => 'required|string|max:255',
            'code' => 'nullable|string|max:50',
            'lecturer' => 'nullable|string|max:255',
            'sks' => 'nullable|integer|min:0',
            'semester' => 'nullable|integer|min:1',
            'is_active' => 'boolean',
        ]);

        $this->subjectService->createSubject($validate);

        return redirect()->back()->with('success', 'Mata Pelajaran berhasil ditambahkan!');
    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'code' => 'nullable|string|max:50',
            'lecturer' => 'nullable|string|max:255',
            'sks' => 'nullable|integer|min:0',
            'semester' => 'nullable|integer|min:1',
            'is_active' => 'boolean',
        ]);

        $this->subjectService->updateSubject($id, $validate);

        return redirect()->back()->with('success', 'Mata Pelajaran berhasil diperbarui!');
    }

    public function destroy(string $id)
    {
        $this->subjectService->deleteSubject($id);

        return redirect()->back()->with('success', 'Mata Pelajaran berhasil dihapus!');
    }
}
