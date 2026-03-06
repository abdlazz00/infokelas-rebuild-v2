<?php

namespace App\Http\Controllers\Superadmin;

use App\Http\Controllers\Controller;
use App\Services\SubscriptionPlanService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubscriptionPlanController extends Controller
{
    public function __construct(
        protected SubscriptionPlanService $planService
    ) {}

    public function index()
    {
        $plans = $this->planService->getAllPlans();

        return Inertia::render('Superadmin/SubscriptionPlans', [
            'plans' => $plans
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price_monthly' => 'required|numeric|min:0',
            'price_annually' => 'required|numeric|min:0',
            'max_classrooms' => 'required|integer|min:-1',
            'max_students' => 'required|integer|min:-1',
            'storage_limit_mb' => 'required|integer|min:-1',
            'has_wa_integration' => 'boolean',
            'max_wa_groups' => 'required|integer|min:-1',
            'is_active' => 'boolean',
        ]);

        $this->planService->createPlan($validated);

        return redirect()->back()->with('success', 'Paket langganan berhasil ditambahkan!');
    }

    public function update(Request $request, string $id) // Ubah ke string
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price_monthly' => 'required|numeric|min:0',
            'price_annually' => 'required|numeric|min:0',
            'max_classrooms' => 'required|integer|min:-1',
            'max_students' => 'required|integer|min:-1',
            'storage_limit_mb' => 'required|integer|min:-1',
            'has_wa_integration' => 'boolean',
            'max_wa_groups' => 'required|integer|min:-1',
            'is_active' => 'boolean',
        ]);

        $this->planService->updatePlan($id, $validated);

        return redirect()->back()->with('success', 'Paket langganan berhasil diperbarui!');
    }

    public function destroy(string $id) // Ubah ke string
    {
        $this->planService->deletePlan($id);

        return redirect()->back()->with('success', 'Paket langganan berhasil dihapus!');
    }
}
