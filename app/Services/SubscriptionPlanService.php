<?php


namespace App\Services;

use App\Repositories\Contracts\SubscriptionPlanRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class SubscriptionPlanService
{
    public function __construct(
        protected SubscriptionPlanRepositoryInterface $planRepository
    )
    {
    }

    public function getAllPlans()
    {
        return $this->planRepository->getAll();
    }

    public function createPlan(array $data)
    {
        DB::beginTransaction();
        try {
            // Di sini nanti bisa ditambahkan logic bisnis lain jika ada
            // Misalnya me-reset default plan, dll

            $plan = $this->planRepository->create($data);

            DB::commit();
            return $plan;
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Gagal membuat paket langganan: ' . $e->getMessage());
            throw $e;
        }
    }

    public function updatePlan(string $id, array $data)
    {
        DB::beginTransaction();
        try {
            $plan = $this->planRepository->update($id, $data);
            DB::commit();
            return $plan;
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Gagal update paket langganan: ' . $e->getMessage());
            throw $e;
        }
    }

    public function deletePlan(string $id)
    {
        return $this->planRepository->delete($id);
    }
}
