<?php

namespace App\Repositories\Contracts;

interface WaGroupRepositoryInterface
{
    public function create(array $data);
    public function delete(string $id);
}
