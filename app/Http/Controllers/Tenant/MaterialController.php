<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Services\MaterialService;
use App\Services\FonnteService;
use App\Models\Material;
use App\Models\WaGroup;
use Illuminate\Http\Request;

class MaterialController extends Controller
{
    public function __construct(
        protected MaterialService $materialService,
        protected FonnteService $fonnteService // Injeksi Service Fonnte
    ) {}

    public function store(Request $request)
    {
        $validate = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'link_url' => 'nullable|required_if:type,link|url',
            'file_path' => 'nullable|required_if:type,file|file|mimes:pdf,docx,jpg,png|max:5120',
            'wa_group_id' => 'nullable|exists:wa_groups,id' // Validasi wa_group
        ]);

        if ($request->hasFile('file_path')) {
            $file = $request->file('file_path');
            $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9_.-]/', '_', $file->getClientOriginalName());
            $validate['file_path'] = $file->storeAs('materials', $filename, 'public');
        }

        // Simpan materi melalui service
        $material = $this->materialService->createMaterial($validate);

        // AUTO BROADCAST JIKA GRUP WA DIPILIH
        if (!empty($validate['wa_group_id'])) {
            // Memastikan data yang kita peroleh berupa Model agar bisa diload relasinya
            $materialModel = $material instanceof Material
                ? $material
                : Material::where('title', $validate['title'])->latest()->first();

            if ($materialModel) {
                $this->sendMaterialsBroadcast($materialModel);
            }
        }

        return redirect()->back()->with('success', 'Materi berhasil ditambahkan!');
    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'link_url' => 'nullable|url|max:255',
            // Update WA Group ID (opsional)
            'wa_group_id' => 'nullable|exists:wa_groups,id'
        ]);

        $this->materialService->updateMaterial($id, $validate);

        return redirect()->back()->with('success', 'Materi berhasil diperbarui!');
    }

    public function destroy(string $id)
    {
        $this->materialService->deleteMaterial($id);

        return redirect()->back()->with('success', 'Materi berhasil dihapus!');
    }

    // ==========================================
    // FUNGSI UNTUK MANUAL BROADCAST DARI TOMBOL
    // ==========================================
    public function broadcast(Material $material)
    {
        if (!$material->wa_group_id) {
            return redirect()->back()->with('error', 'Grup WA belum dipilih untuk materi ini.');
        }

        $this->sendWaBroadcast($material);

        return redirect()->back()->with('success', 'Broadcast Notifikasi WA berhasil dikirim!');
    }

    // ==========================================
    // HELPER: LOGIKA PENGIRIMAN PESAN KE FONNTE
    // ==========================================
    private function sendMaterialsBroadcast(Material $material)
    {
        $material->load(['subject', 'classroom']);
        $waGroup = WaGroup::find($material->wa_group_id);

        if ($waGroup && $waGroup->jid && $waGroup->status === 'approved') {
            $pesan = "*📚 MATERI BARU DITAMBAHKAN*\n\n";
            $pesan .= "Kelas: *{$material->classroom->name}*\n";
            $pesan .= "Mata Pelajaran: *{$material->subject->name}*\n";
            $pesan .= "Judul Materi: *{$material->title}*\n\n";

            if ($material->description) {
                $pesan .= "Deskripsi:\n_{$material->description}_\n\n";
            }

            $pesan .= "Silakan akses portal Infokelas untuk mengunduh/melihat materi secara lengkap.\n\n";

            // Eksekusi pengiriman via Fonnte
            $this->fonnteService->sendMessage($waGroup->jid, $pesan);
        }
    }
}
