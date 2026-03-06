<?php

namespace App\Services;

use App\Repositories\Contracts\MaterialRepositoryInterface;

class MaterialService
{
    public function __construct(
        protected MaterialRepositoryInterface $materialRepository
    ) {}

    public function createMaterial(array $data)
    {
        return $this->materialRepository->create($data);
    }

    public function updateMaterial(string $id, array $data)
    {
        return $this->materialRepository->update($id, $data);
    }

    public function deleteMaterial(string $id)
    {
        return $this->materialRepository->delete($id);
    }
}
