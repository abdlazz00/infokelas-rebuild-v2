<?php

namespace App\Repositories\Eloquent;

use App\Models\AssignmentSubmission;
use App\Repositories\Contracts\AssignmentSubmissionRepositoryInterface;

class AssignmentSubmissionRepository implements AssignmentSubmissionRepositoryInterface
{
    public function __construct(
        protected AssignmentSubmission $model
    ) {}

    public function updateOrCreateSubmission(string $assignmentId, string $studentId, array $data)
    {
        return $this->model->updateOrCreate(
            ['assignment_id' => $assignmentId, 'student_id' => $studentId],
            $data
        );
    }
}
