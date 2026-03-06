<?php

namespace App\Services;

use App\Repositories\Contracts\WaGroupRepositoryInterface;

class WaGroupService
{
    public function __construct(
        protected WaGroupRepositoryInterface $waGroupRepository
    ) {}

    public function createRequest(array $data)
    {
        $data['status'] = 'pending';
        return $this->waGroupRepository->create($data);
    }

    public function deleteGroup(string $id)
    {
        return $this->waGroupRepository->delete($id);
    }
}
