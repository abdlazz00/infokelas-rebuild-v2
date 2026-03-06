<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\WaGroupService;
use App\Services\TenantSubscriptionService;

class WaGroupController extends Controller
{
    public function __construct(
        protected WaGroupService $waGroupService,
        protected TenantSubscriptionService $subscriptionService
    ) {}

    public function store(Request $request)
    {
        $validated = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'name' => 'required|string|max:255',
            'invite_link' => 'required|url|max:255',
        ]);

        try {
            $this->subscriptionService->checkWaGroupLimit($request->user()->id);

            $this->waGroupService->createRequest($validated);

            return redirect()->back()->with('success', 'Pengajuan Grup WA berhasil dikirim. Menunggu persetujuan Admin.');

        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    public function destroy(string $id)
    {
        $this->waGroupService->deleteGroup($id);

        return redirect()->back()->with('success', 'Grup WA berhasil dihapus.');
    }
}
