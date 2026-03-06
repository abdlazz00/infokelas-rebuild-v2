<?php

namespace App\Repositories\Contracts;

interface UserRepositoryInterface
{
    public function countUsersByRole(string $role): int;
    public function getTenantsWithClassroomCount();
}
