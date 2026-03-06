<?php

namespace App\Services;

use App\Models\User; // Ganti dengan Model Tenant Anda jika berbeda
use App\Models\Classroom;
use Illuminate\Support\Facades\DB;

class TenantSubscriptionService
{
    public function getSubscriptionDetails(string $tenantId)
    {
        // 1. Ambil data tenant beserta paket langganannya
        $tenant = User::with('subscriptionPlan')->findOrFail($tenantId);
        $plan = $tenant->subscriptionPlan;

        if (!$plan) {
            return null;
        }

        // 2. Hitung Penggunaan (Usage)
        // Hitung total kelas
        $classroomsCount = Classroom::where('tenant_id', $tenantId)->count();

        // Hitung total siswa (unik) di semua kelas milik tenant ini
        $studentsCount = DB::table('classroom_student')
            ->join('classrooms', 'classroom_student.classroom_id', '=', 'classrooms.id')
            ->where('classrooms.tenant_id', $tenantId)
            ->distinct('classroom_student.student_id')
            ->count('classroom_student.student_id');

        $storageUsedMb = 0;

        // Hitung grup WA (Jika ada tabel wa_groups)
        $waGroupsCount = DB::table('wa_groups')->where('classroom_id', function($query) use ($tenantId) {
            $query->select('id')->from('classrooms')->where('tenant_id', $tenantId)->limit(1);
        })->count();

        return [
            'plan' => $plan,
            'usage' => [
                'classrooms' => $classroomsCount,
                'students' => $studentsCount,
                'storage_mb' => $storageUsedMb,
                'wa_groups' => $waGroupsCount,
            ]
        ];
    }

    public function checkClassroomLimit(string $tenantId): void
    {
        $details = $this->getSubscriptionDetails($tenantId);

        if (!$details) {
            throw new \Exception('Anda belum terdaftar di paket langganan manapun. Hubungi Admin.');
        }

        $limit = $details['plan']->max_classrooms;
        $used = $details['usage']['classrooms'];

        if ($limit !== -1 && $used >= $limit) {
            throw new \Exception('Gagal: Limit maksimal kelas untuk paket Anda telah tercapai. Silakan upgrade paket.');
        }
    }

    public function checkWaGroupLimit(string $tenantId): void
    {
        $details = $this->getSubscriptionDetails($tenantId);

        if (!$details) {
            throw new \Exception('Anda belum terdaftar di paket langganan manapun. Hubungi Admin.');
        }

        if (!$details['plan']->has_wa_integration) {
            throw new \Exception('Akses Ditolak: Paket Anda saat ini tidak mendukung fitur integrasi WhatsApp.');
        }

        $limit = $details['plan']->max_wa_groups;
        $used = $details['usage']['wa_groups'];

        if ($limit !== -1 && $used >= $limit) {
            throw new \Exception('Gagal: Kuota maksimal Grup WhatsApp Anda telah tercapai.');
        }
    }
}
