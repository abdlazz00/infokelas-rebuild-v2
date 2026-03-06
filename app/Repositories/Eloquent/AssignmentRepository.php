<?php

namespace App\Repositories\Eloquent;

use App\Models\Assignment;
use App\Repositories\Contracts\AssignmentRepositoryInterface;

class AssignmentRepository implements AssignmentRepositoryInterface
{
    public function __construct(
        protected Assignment $model
    ) {}

    public function getBySubject(string $subjectId)
    {
        return $this->model->where('subject_id', $subjectId)
            ->orderBy('deadline', 'asc') // Urutkan berdasarkan deadline terdekat
            ->get();
    }

    public function findById(string $id)
    {
        return $this->model->findOrFail($id);
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update(string $id, array $data)
    {
        $assignment = $this->findById($id);
        $assignment->update($data);
        return $assignment;
    }

    public function delete(string $id)
    {
        $assignment = $this->findById($id);
        return $assignment->delete();
    }
}
