import React, { useState } from 'react';
import SuperadminLayout from '@/Layouts/SuperadminLayout';
import { Head, router } from '@inertiajs/react';
import { Building2, Search } from 'lucide-react';

// Import Komponen
import TenantTable from './TenantPartials/TenantTable';
import ConfirmModal from '@/Components/ConfirmModal';

export default function Tenants({ tenants }) {
    const [searchQuery, setSearchQuery] = useState('');

    // State untuk Confirm Modal
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        tenantId: null,
        tenantName: ''
    });

    // Fungsi Pencarian
    const filteredTenants = tenants.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Fungsi Trigger Modal Suspend
    const triggerSuspend = (tenant) => {
        setConfirmDialog({
            isOpen: true,
            tenantId: tenant.id,
            tenantName: tenant.name
        });
    };

    // Fungsi Eksekusi Suspend
    const executeSuspend = () => {
        // Asumsi rute untuk suspend (Sesuaikan dengan routes web.php kamu nanti)
        // router.post(route('superadmin.tenants.suspend', confirmDialog.tenantId), {}, {
        //     onSuccess: () => setConfirmDialog({ isOpen: false, tenantId: null, tenantName: '' })
        // });

        // Untuk sementara kita tutup modal dan tampilkan pesan sukses (karena endpoint belum ada)
        alert(`Tenant ${confirmDialog.tenantName} berhasil di-suspend! (Simulasi)`);
        setConfirmDialog({ isOpen: false, tenantId: null, tenantName: '' });
    };

    return (
        <SuperadminLayout>
            <Head title="Manajemen Instansi (Tenant)" />

            <div className="py-8 md:py-12 p-4 md:p-8">
                <div className="max-w-7xl mx-auto space-y-6">

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                                <Building2 className="text-indigo-600" size={32} /> Daftar Instansi
                            </h1>
                            <p className="text-gray-500 mt-2">Kelola semua sekolah, institusi, atau guru independen yang menggunakan SaaS InfoKelas.</p>
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full md:w-80">
                            <input
                                type="text"
                                placeholder="Cari nama tenant atau email..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all"
                            />
                            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                        </div>
                    </div>

                    {/* Panggil Komponen Tabel */}
                    <TenantTable
                        tenants={filteredTenants}
                        onSuspend={triggerSuspend}
                    />

                </div>
            </div>

            {/* Modal Konfirmasi Suspend */}
            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, tenantId: null, tenantName: '' })}
                onConfirm={executeSuspend}
                title="Suspend Tenant?"
                message={`Apakah Anda yakin ingin menangguhkan (suspend) akses untuk "${confirmDialog.tenantName}"? Mereka tidak akan bisa login sampai akun diaktifkan kembali.`}
                confirmText="Ya, Suspend Akun"
                type="warning"
            />
        </SuperadminLayout>
    );
}
