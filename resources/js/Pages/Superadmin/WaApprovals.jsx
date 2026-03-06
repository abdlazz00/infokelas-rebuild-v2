import React, { useState } from 'react';
import SuperadminLayout from '@/Layouts/SuperadminLayout';
import { Head, router } from '@inertiajs/react';
import { MessageCircle } from 'lucide-react';

// Import Komponen
import WaRequestTable from './WaApprovalsPartials/WaRequestTable.jsx';
import WaApproveModal from './WaApprovalsPartials/WaApproveModal';
import ConfirmModal from '@/Components/ConfirmModal';

export default function WaApprovals({ requests }) {
    // State untuk Modal Approve
    const [isApproveOpen, setIsApproveOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);

    // State untuk Modal Confirm Tolak
    const [confirmReject, setConfirmReject] = useState({ isOpen: false, id: null, groupName: '' });

    const openApproveModal = (group) => {
        setSelectedGroup(group);
        setIsApproveOpen(true);
    };

    const triggerReject = (group) => {
        setConfirmReject({ isOpen: true, id: group.id, groupName: group.name });
    };

    const executeReject = () => {
        router.put(route('superadmin.wa-approvals.reject', confirmReject.id), {}, {
            onSuccess: () => setConfirmReject({ isOpen: false, id: null, groupName: '' })
        });
    };

    return (
        <SuperadminLayout>
            <Head title="Persetujuan Grup WA" />
            <div className="py-8 p-4 md:p-8">
                <div className="max-w-7xl mx-auto space-y-6">

                    <div className="mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                            <MessageCircle className="text-emerald-500" size={32} /> Pengajuan Integrasi WhatsApp
                        </h1>
                        <p className="text-gray-500 mt-2">Setujui pengajuan grup WA dari instansi dan tautkan JID Fonnte.</p>
                    </div>

                    <WaRequestTable
                        requests={requests}
                        onApprove={openApproveModal}
                        onReject={triggerReject}
                    />

                </div>
            </div>

            {/* Modal Setujui (Isi JID) */}
            <WaApproveModal
                isOpen={isApproveOpen}
                onClose={() => setIsApproveOpen(false)}
                selectedGroup={selectedGroup}
            />

            {/* Modal Konfirmasi Tolak */}
            <ConfirmModal
                isOpen={confirmReject.isOpen}
                onClose={() => setConfirmReject({ isOpen: false, id: null, groupName: '' })}
                onConfirm={executeReject}
                title="Tolak Pengajuan?"
                message={`Yakin ingin menolak pengajuan grup WA "${confirmReject.groupName}"? Tenant harus mengajukan ulang jika ditolak.`}
                confirmText="Ya, Tolak"
                type="danger"
            />
        </SuperadminLayout>
    );
}
