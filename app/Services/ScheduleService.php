<?php

namespace App\Services;

use App\Repositories\Contracts\ScheduleRepositoryInterface;

class ScheduleService
{
    public function __construct(
        protected ScheduleRepositoryInterface $scheduleRepository
    ) {}

    public function getTenantSchedules(string $tenantId)
    {
        return $this->scheduleRepository->getTenantSchedules($tenantId);
    }

    public function getClassroomSchedules(string $classroomId)
    {
        return $this->scheduleRepository->getByClassroom($classroomId);
    }

    public function createSchedule(array $data)
    {
        return $this->scheduleRepository->create($data);
    }

    public function updateSchedule(string $id, array $data)
    {
        return $this->scheduleRepository->update($id, $data);
    }

    public function deleteSchedule(string $id)
    {
        return $this->scheduleRepository->delete($id);
    }
}
