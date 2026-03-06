<?php

namespace App\Repositories\Eloquent;

use App\Models\Subject;
use App\Repositories\Contracts\SubjectRepositoryInterface;

class SubjectRepository implements SubjectRepositoryInterface
{
    public function __construct(
        protected Subject $model
    ) {}

    public function getByClassroom(string $classroomId)
    {
        return $this->model->where('classroom_id', $classroomId)
            ->orderBy('created_at', 'desc')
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
        $subject = $this->findById($id);
        $subject->update($data);
        return $subject;
    }

    public function delete(string $id)
    {
        $subject = $this->findById($id);
        return $subject->delete();
    }
}
