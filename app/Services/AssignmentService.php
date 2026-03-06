<?php

namespace App\Services;

use App\Repositories\Contracts\AssignmentRepositoryInterface;

class AssignmentService
{
    public function __construct(
        protected AssignmentRepositoryInterface $assignmentRepository
    ) {}

    public function createAssignment(array $data)
    {
        $data['is_active'] = $data['is_active'] ?? true;
        return $this->assignmentRepository->create($data);
    }

    public function updateAssignment(string $id, array $data)
    {
        return $this->assignmentRepository->update($id, $data);
    }

    public function deleteAssignment(string $id)
    {
        return $this->assignmentRepository->delete($id);
    }
}
