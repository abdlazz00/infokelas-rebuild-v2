<?php


namespace App\Services;

use App\Repositories\Contracts\AssignmentSubmissionRepositoryInterface;
use App\Models\AssignmentSubmission;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class AssignmentSubmissionService
{
    public function __construct(
        protected AssignmentSubmissionRepositoryInterface $submissionRepository
    ) {}

    public function submitAssignment(string $assignmentId, string $studentId, string $studentName, UploadedFile $file)
    {
        // 1. Cek file lama di database, jika ada, hapus dari folder server agar tidak numpuk
        $existingSubmission = AssignmentSubmission::where('assignment_id', $assignmentId)
            ->where('student_id', $studentId)
            ->first();

        if ($existingSubmission && $existingSubmission->file_url) {
            Storage::disk('public')->delete($existingSubmission->file_url);
        }

        // 2. Pemrosesan nama file baru
        $cleanStudentName = preg_replace('/[^a-zA-Z0-9]/', '', $studentName);
        $cleanFileName = preg_replace('/[^a-zA-Z0-9_.-]/', '_', $file->getClientOriginalName());
        $filename = time() . '_' . $cleanStudentName . '_' . $cleanFileName;

        $path = $file->storeAs('submissions', $filename, 'public');

        // 3. Simpan/Update ke database melalui Repository
        return $this->submissionRepository->updateOrCreateSubmission(
            $assignmentId,
            $studentId,
            [
                'file_url' => $path,
                'submitted_at' => now()
            ]
        );
    }
}
