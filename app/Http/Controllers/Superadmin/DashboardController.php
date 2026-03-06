<?php

namespace App\Http\Controllers\Superadmin;

use App\Http\Controllers\Controller;
use App\Services\SuperadminDashboardService;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        protected SuperadminDashboardService $dashboardService
    ) {}

    public function index()
    {
        return Inertia::render('Superadmin/Dashboard', [
            'stats' => $this->dashboardService->getDashboardStats()
        ]);
    }
}
