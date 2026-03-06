<?php

namespace App\Http\Controllers\Superadmin;

use App\Http\Controllers\Controller;
use App\Models\WaGroup;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WaApprovalController extends Controller
{
    public function index()
    {
        // Ambil semua request WA, urutkan yang pending di atas
        $requests = WaGroup::with(['classroom.tenant'])->orderByRaw("FIELD(status, 'pending', 'approved', 'rejected')")->latest()->get();

        return Inertia::render('Superadmin/WaApprovals', [
            'requests' => $requests
        ]);
    }

    public function approve(Request $request, WaGroup $waGroup)
    {
        $request->validate([
            'jid' => 'required|string|max:255'
        ]);

        $waGroup->update([
            'jid' => $request->jid,
            'status' => 'approved'
        ]);

        return redirect()->back()->with('success', 'Grup berhasil disetujui & JID ditautkan.');
    }

    public function reject(WaGroup $waGroup)
    {
        $waGroup->update(['status' => 'rejected']);
        return redirect()->back()->with('success', 'Pengajuan Grup ditolak.');
    }
}
