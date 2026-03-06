<?php


namespace App\Services;

use App\Repositories\Contracts\UserRepositoryInterface;
use App\Repositories\Contracts\ClassroomRepositoryInterface;

class SuperadminDashboardService
{
    public function __construct(
        protected UserRepositoryInterface $userRepository,
        protected ClassroomRepositoryInterface $classroomRepository
    )
    {
    }

    public function getDashboardStats(): array
    {
        return [
            'tenants' => $this->userRepository->countUsersByRole('tenant'),
            'students' => $this->userRepository->countUsersByRole('student'),
            'classrooms' => $this->classroomRepository->countAllClassrooms(),
        ];
    }
}
