<?php


namespace App\Services;

use App\Repositories\Contracts\UserRepositoryInterface;

class TenantManagementService
{
    public function __construct(
        protected UserRepositoryInterface $userRepository
    )
    {
    }

    public function getAllTenants()
    {
        return $this->userRepository->getTenantsWithClassroomCount();
    }
}
