<?php

namespace App\Services;

use App\Repositories\Contracts\ClassroomRepositoryInterface;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Exception;

class ClassroomService
{
    public function __construct(
        protected ClassroomRepositoryInterface $classroomRepository
    ) {}

    public function getTenantClassrooms(string $tenantId)
    {
        return $this->classroomRepository->getAllByTenant($tenantId);
    }

    public function getClassroomById(string $id)
    {
        return $this->classroomRepository->findById($id);
    }

    public function createClassroom(array $data)
    {
        // Menggunakan Database Transaction untuk keamanan data
        return DB::transaction(function () use ($data) {

            // Generate kode kelas acak (misal: INF-X8Y9Z)
            $data['code'] = 'INF-' . strtoupper(Str::random(5));
            $data['is_active'] = true;

            return $this->classroomRepository->create($data);
        });
    }

    public function updateClassroom(string $id, array $data)
    {
        return $this->classroomRepository->update($id, $data);
    }

    public function deleteClassroom(string $id)
    {
        return $this->classroomRepository->delete($id);
    }
}
