<?php

namespace App\Repositories\Eloquent;

use App\Models\Classroom;
use App\Repositories\Contracts\ClassroomRepositoryInterface;

class ClassroomRepository implements ClassroomRepositoryInterface
{
    public function __construct(
        protected Classroom $model
    ) {}

    public function getAllByTenant(string $tenantId)
    {
        return $this->model->where('tenant_id', $tenantId)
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
        $classroom = $this->findById($id);
        return $classroom->update($data);
    }

    public function delete(string $id)
    {
        $classroom = $this->findById($id);
        return $classroom->delete();
    }

    public function countAllClassrooms(): int
    {
        return $this->model->count();
    }
}
