<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\AssignmentSubmissionService;
use Illuminate\Http\Request;

class AssignmentSubmissionController extends Controller
{
    public function __construct(
        protected AssignmentSubmissionService $submissionService
    ) {}

    public function store(Request $request, string $assignmentId)
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf,doc,docx,zip,rar,png,jpg,jpeg|max:10240',
        ]);

        $this->submissionService->submitAssignment(
            $assignmentId,
            $request->user()->id,
            $request->user()->name,
            $request->file('file')
        );

        return redirect()->back()->with('success', 'Tugas berhasil dikumpulkan!');
    }
}
