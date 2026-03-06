<?php

namespace App\Repositories\Eloquent;

use App\Models\Material;
use App\Repositories\Contracts\MaterialRepositoryInterface;

class MaterialRepository implements MaterialRepositoryInterface
{
    public function __construct(
        protected Material $model
    ) {}

    public function getBySubject(string $subjectId)
    {
        return $this->model->where('subject_id', $subjectId)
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
        $material = $this->findById($id);
        $material->update($data);
        return $material;
    }

    public function delete(string $id)
    {
        $material = $this->findById($id);
        return $material->delete();
    }
}
