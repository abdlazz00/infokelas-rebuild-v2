<?php

namespace App\Repositories\Eloquent;

use App\Models\WaGroup;
use App\Repositories\Contracts\WaGroupRepositoryInterface;

class WaGroupRepository implements WaGroupRepositoryInterface
{
    public function create(array $data)
    {
        return WaGroup::create($data);
    }

    public function delete(string $id)
    {
        $waGroup = WaGroup::findOrFail($id);
        return $waGroup->delete();
    }
}
