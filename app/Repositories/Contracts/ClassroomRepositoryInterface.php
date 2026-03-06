<?php

namespace App\Repositories\Contracts;

interface ClassroomRepositoryInterface
{
    public function getAllByTenant(string $tenantId);
    public function findById(string $id);
    public function create(array $data);
    public function update(string $id, array $data);
    public function delete(string $id);
    public function countAllClassrooms(): int;
}
