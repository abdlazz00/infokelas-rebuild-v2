<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Services\TenantSubscriptionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubscriptionController extends Controller
{
    public function __construct(
        protected TenantSubscriptionService $subscriptionService
    ) {}

    public function index(Request $request)
    {
        $data = $this->subscriptionService->getSubscriptionDetails($request->user()->id);

        return Inertia::render('Tenant/MySubscription', [
            'subscription' => $data ? $data['plan'] : null,
            'usage' => $data ? $data['usage'] : null,
        ]);
    }
}
