<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\WaGroup;
use App\Services\AssignmentService;
use App\Services\FonnteService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssignmentController extends Controller
{
    //
    public function __construct(
        protected AssignmentService $assignmentService,
        protected FonnteService $fonnteService
    ) {}

    public function store(Request $request)
    {
        $validate = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'deadline' => 'required|date',
            'require_submission' => 'boolean',
            'file_url' => 'nullable|file|mimes:pdf,docx,jpg,png|max:5120',
            'wa_group_id' => 'nullable|exists:wa_groups,id'
        ]);

        if ($request->hasFile('file_url')) {
            $file = $request->file('file_url');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9_.-]/', '_', $file->getClientOriginalName());
            $validate['file_url'] = $file->storeAs('assignments', $filename, 'public');
        }

        $assignment = $this->assignmentService->createAssignment($validate);

        if (!empty($validate['wa_group_id'])) {
            $assignmentModel = $assignment instanceof Assignment
                ? $assignment
                : Assignment::where('title', $validate['title'])->latest()->first();

            if ($assignmentModel) {
                $this->sendAssignmentBroadcast($assignmentModel);
            }
        }

        return redirect()->back()->with('success', 'Tugas berhasil diposting!');

    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'deadline' => 'required|date',
            'require_submission' => 'boolean',
            'is_active' => 'boolean',
            'wa_group_id' => 'nullable|exists:wa_groups,id'
        ]);

        if ($request->hasFile('file_url')) {
            $file = $request->file('file_url');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9_.-]/', '_', $file->getClientOriginalName());
            $validate['file_url'] = $file->storeAs('assignments', $filename, 'public');
        }

        $this->assignmentService->updateAssignment($id, $validate);

        return redirect()->back()->with('success', 'Tugas berhasil diperbarui!');

    }

    public function show(string $id)
    {
        $assignment = Assignment::with([
            'subject',
            'classroom.students',
            'submissions'
        ])->findOrFail($id);

        return Inertia::render('Tenant/AssignmentSubmissions', [
            'assignment' => $assignment,
            'subject' => $assignment->subject,
            'classroom' => $assignment->classroom,
            'students' => $assignment->classroom->students,
            'submissions' => $assignment->submissions,
        ]);
    }

    public function destroy(string $id)
    {
        $this->assignmentService->deleteAssignment($id);

        return redirect()->back()->with('success', 'Tugas berhasil dihapus!');
    }

    public function broadcast(Assignment $assignment)
    {
        if (!$assignment->wa_group_id) {
            return redirect()->back()->with('error', 'Grup WA belum dipilih untuk tugas ini.');
        }
        $this->sendAssignmentBroadcast($assignment);
        return redirect()->back()->with('success', 'Broadcast Notifikasi WA berhasil dikirim!');
    }

    public function sendAssignmentBroadcast(Assignment $assignment)
    {
        $assignment->load(['subject', 'classroom']);
        $waGroup = WaGroup::find($assignment->wa_group_id);

        if ($waGroup && $waGroup->jid && $waGroup->status === 'approved') {
            $pesan = "*TUGAS BARU DIBERIKAN*\n\n";
            $pesan .= "Kelas: *{$assignment->classroom->name}*\n";
            $pesan .= "Mata Kuliah: *{$assignment->subject->name}*\n";
            $pesan .= "Tugas: *{$assignment->title}*\n";

            $deadlineFormated = date('d F Y - H:i', strtotime($assignment->deadline));
            $pesan .= "Tenggat Waktu: *{$deadlineFormated}*\n\n";

            if ($assignment->description) {
                $pesan .= "*Instruksi:*\n_{$assignment->description}_\n\n";
            }

            $pesan .= "Segera cek Portal Infokelas untuk melihat detail tugas!";

            $this->fonnteService->sendMessage($waGroup->jid, $pesan);
        }
    }
}
