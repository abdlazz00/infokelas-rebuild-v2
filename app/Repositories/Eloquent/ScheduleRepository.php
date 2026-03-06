<?php

namespace App\Repositories\Eloquent;

use App\Models\Schedule;
use App\Repositories\Contracts\ScheduleRepositoryInterface;

class ScheduleRepository implements ScheduleRepositoryInterface
{
    public function __construct(
        protected Schedule $model
    ) {}

    public function getTenantSchedules($tenantId)
    {
        return Schedule::with(['classroom', 'subject'])
            ->whereHas('classroom', function ($query) use ($tenantId) {
                $query->where('tenant_id', $tenantId);
            })
            ->orderBy('day_of_week')
            ->orderBy('start_time')
            ->get();
    }

    public function getByClassroom(string $classroomId)
    {
        return $this->model->where('classroom_id', $classroomId)
            ->with('subject')
            ->orderBy('day_of_week', 'asc')
            ->orderBy('start_time', 'asc')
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
        $schedule = $this->findById($id);
        $schedule->update($data);
        return $schedule;
    }

    public function delete(string $id)
    {
        $schedule = $this->findById($id);
        return $schedule->delete();
    }
}
