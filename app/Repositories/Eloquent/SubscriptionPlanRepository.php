<?php

namespace App\Repositories\Eloquent;

use App\Models\SubscriptionPlan;
use App\Repositories\Contracts\SubscriptionPlanRepositoryInterface;

class SubscriptionPlanRepository implements SubscriptionPlanRepositoryInterface
{
    public function getAll()
    {
        return SubscriptionPlan::orderBy('price_monthly', 'asc')->get();
    }

    public function getById(string $id)
    {
        return SubscriptionPlan::findOrFail($id);
    }

    public function create(array $data)
    {
        return SubscriptionPlan::create($data);
    }

    public function update(string $id, array $data)
    {
        $plan = $this->getById($id);
        $plan->update($data);
        return $plan;
    }

    public function delete(string $id)
    {
        $plan = $this->getById($id);
        return $plan->delete();
    }
}
