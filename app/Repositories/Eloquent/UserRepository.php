<?php

namespace App\Repositories\Eloquent;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    public function __construct(
        protected User $model
    ) {}

    public function countUsersByRole(string $role): int
    {
        return $this->model->where('role', $role)->count();
    }

    public function getTenantsWithClassroomCount()
    {
        return $this->model->where('role', 'tenant')
            ->withCount('classrooms')
            ->orderBy('created_at', 'desc')
            ->get();
    }
}
