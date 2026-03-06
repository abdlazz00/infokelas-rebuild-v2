<?php

namespace App\Repositories\Contracts;

interface SubjectRepositoryInterface
{
    public function getByClassroom(string $classroomId);
    public function findById(string $id);
    public function create(array $data);
    public function update(string $id, array $data);
    public function delete(string $id);
}
