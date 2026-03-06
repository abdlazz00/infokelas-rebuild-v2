<?php

namespace App\Services;

use App\Repositories\Contracts\SubjectRepositoryInterface;
use Exception;

class SubjectService
{
    public function __construct(
        protected SubjectRepositoryInterface $subjectRepository
    ) {}

    public function getClassroomSubjects(string $classroomId)
    {
        return $this->subjectRepository->getByClassroom($classroomId);
    }

    public function getSubjectById(string $id)
    {
        return $this->subjectRepository->findById($id);
    }

    public function createSubject(array $data)
    {
        // Set default values jika tidak diisi
        $data['is_active'] = $data['is_active'] ?? true;
        $data['semester'] = $data['semester'] ?? 1;
        $data['sks'] = $data['sks'] ?? 0;

        return $this->subjectRepository->create($data);
    }

    public function updateSubject(string $id, array $data)
    {
        return $this->subjectRepository->update($id, $data);
    }

    public function deleteSubject(string $id)
    {
        return $this->subjectRepository->delete($id);
    }
}
