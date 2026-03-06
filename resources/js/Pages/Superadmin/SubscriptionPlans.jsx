import React, { useState } from 'react';
import SuperadminLayout from '@/Layouts/SuperadminLayout';
import { Head, router } from '@inertiajs/react';
import { Package, Plus } from 'lucide-react';

// Import Komponen Partials
import PlanCard from './SubscriptionPartials/PlanCard';
import PlanFormModal from './SubscriptionPartials/PlanFormModal';
import ConfirmModal from '@/Components/ConfirmModal';

export default function SubscriptionPlans({ plans = [] }) {
    // State Modal Form
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create'); // 'create' atau 'edit'
    const [selectedPlan, setSelectedPlan] = useState(null);

    // State Modal Delete
    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, idToDelete: null, planName: '' });

    // Handlers
    const openCreateModal = () => {
        setModalMode('create');
        setSelectedPlan(null);
        setIsFormModalOpen(true);
    };

    const openEditModal = (plan) => {
        setModalMode('edit');
        setSelectedPlan(plan);
        setIsFormModalOpen(true);
    };

    const triggerDelete = (plan) => {
        setConfirmDialog({ isOpen: true, idToDelete: plan.id, planName: plan.name });
    };

    const executeDelete = () => {
        router.delete(route('superadmin.subscription-plans.destroy', confirmDialog.idToDelete), {
            onSuccess: () => setConfirmDialog({ isOpen: false, idToDelete: null, planName: '' })
        });
    };

    return (
        <SuperadminLayout>
            <Head title="Manajemen Paket Langganan" />

            <div className="py-8 md:py-12 p-4 md:p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
                        <div>
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                                <Package className="text-indigo-600" size={32} /> Paket Langganan (Pricing)
                            </h1>
                            <p className="text-gray-500 mt-2">Kelola daftar harga dan batasan fitur SaaS yang ditawarkan kepada Instansi.</p>
                        </div>
                        <button onClick={openCreateModal} className="shrink-0 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-md shadow-indigo-200 transition-all">
                            <Plus size={20} /> Buat Paket Baru
                        </button>
                    </div>

                    {/* Grid Cards Pricing */}
                    {plans.length === 0 ? (
                        <div className="bg-white border-2 border-dashed border-gray-300 rounded-3xl py-24 text-center">
                            <Package size={64} className="mx-auto text-gray-300 mb-4" />
                            <h3 className="text-2xl font-black text-gray-900 mb-2">Belum Ada Paket Harga</h3>
                            <p className="text-gray-500 max-w-md mx-auto">Anda belum membuat skema harga apapun untuk SaaS InfoKelas. Silakan buat paket pertama Anda.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 items-stretch">
                            {plans.map(plan => (
                                <PlanCard
                                    key={plan.id}
                                    plan={plan}
                                    onEdit={openEditModal}
                                    onDelete={triggerDelete}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Form (Create/Edit) */}
            <PlanFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                mode={modalMode}
                planData={selectedPlan}
            />

            {/* Modal Konfirmasi Hapus */}
            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, idToDelete: null, planName: '' })}
                onConfirm={executeDelete}
                title="Hapus Paket?"
                message={`Apakah Anda yakin ingin menghapus paket "${confirmDialog.planName}" secara permanen? Pastikan tidak ada Tenant yang sedang menggunakan paket ini!`}
                confirmText="Ya, Hapus Paket"
                type="danger"
            />
        </SuperadminLayout>
    );
}
