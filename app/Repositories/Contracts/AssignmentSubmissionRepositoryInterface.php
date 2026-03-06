<?php

namespace App\Repositories\Contracts;

interface AssignmentSubmissionRepositoryInterface
{
    public function updateOrCreateSubmission(string $assignmentId, string $studentId, array $data);
}
