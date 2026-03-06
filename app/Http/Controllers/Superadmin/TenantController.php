<?php


namespace App\Http\Controllers\Superadmin;

use App\Http\Controllers\Controller;
use App\Services\TenantManagementService;
use Inertia\Inertia;

class TenantController extends Controller
{
    public function __construct(
        protected TenantManagementService $tenantService
    )
    {
    }

    public function index()
    {
        return Inertia::render('Superadmin/Tenants', [
            'tenants' => $this->tenantService->getAllTenants()
        ]);
    }
}
