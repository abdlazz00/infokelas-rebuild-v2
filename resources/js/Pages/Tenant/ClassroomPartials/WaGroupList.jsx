import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import { MessageCircle, Plus, Trash2, X } from 'lucide-react';

// 1. IMPORT KOMPONEN CONFIRM MODAL
import ConfirmModal from '@/Components/ConfirmModal';

export default function WaGroupList({ classroom, waGroups }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // ==================================================
    // 2. STATE KHUSUS UNTUK CONFIRM MODAL
    // ==================================================
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        idToDelete: null,
        groupName: ''
    });

    const { data, setData, post, processing, reset } = useForm({
        classroom_id: classroom.id,
        name: '',
        invite_link: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('tenant.wa-groups.store'), {
            onSuccess: () => {
                setIsModalOpen(false);
                reset('name', 'invite_link');
            }
        });
    };

    // 3. FUNGSI UNTUK MEMUNCULKAN MODAL (Bukan langsung hapus)
    const triggerDelete = (group) => {
        setConfirmDialog({
            isOpen: true,
            idToDelete: group.id,
            groupName: group.name
        });
    };

    // 4. FUNGSI EKSEKUSI HAPUS
    const executeDelete = () => {
        router.delete(route('tenant.wa-groups.destroy', confirmDialog.idToDelete), {
            onSuccess: () => {
                setConfirmDialog({ isOpen: false, idToDelete: null, groupName: '' });
            }
        });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-800">Daftar Grup WhatsApp</h2>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                    <Plus size={16} /> Ajukan Grup WA
                </button>
            </div>

            {waGroups.length === 0 ? (
                <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                    <MessageCircle size={56} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Belum Ada Grup WA</h3>
                    <p>Ajukan grup WA kelas Anda agar sistem dapat mengirim notifikasi tugas otomatis.</p>
                </div>
            ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Nama Grup WhatsApp</th>
                            <th className="px-6 py-4 font-bold w-48">Status Integrasi</th>
                            <th className="px-6 py-4 font-bold text-center w-24">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                        {waGroups.map(group => (
                            <tr key={group.id} className="hover:bg-emerald-50/30 transition-colors group-row">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${group.status === 'approved' ? 'bg-emerald-100 text-emerald-600 border-emerald-200' : group.status === 'rejected' ? 'bg-red-100 text-red-600 border-red-200' : 'bg-amber-100 text-amber-600 border-amber-200'}`}>
                                            <MessageCircle size={20} />
                                        </div>
                                        <span className="font-bold text-gray-900 text-base">{group.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-middle">
                                    {group.status === 'approved' ? (
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">Aktif Terhubung</span>
                                    ) : group.status === 'rejected' ? (
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-red-100 text-red-700 border border-red-200">Ditolak Admin</span>
                                    ) : (
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">Menunggu Admin</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-center align-middle">
                                    {/* 5. UBAH TOMBOL DELETE MEMANGGIL triggerDelete */}
                                    <button
                                        onClick={() => triggerDelete(group)}
                                        title="Hapus / Batalkan Pengajuan"
                                        className="p-1.5 text-gray-400 hover:text-red-600 bg-white border border-gray-200 rounded-lg transition-colors mx-auto block"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Pengajuan WA */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-zoom-in">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900">Ajukan Grup WA</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-white p-1 rounded-full"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Tampilan Grup <span className="text-red-500">*</span></label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm focus:border-emerald-500 focus:ring-emerald-500" placeholder="Contoh: InfoKelas 10 IPA" required />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Link Invite Grup WhatsApp <span className="text-red-500">*</span></label>
                                <input type="url" value={data.invite_link} onChange={e => setData('invite_link', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm focus:border-emerald-500 focus:ring-emerald-500" placeholder="https://chat.whatsapp.com/..." required />
                                <p className="text-xs text-gray-500 mt-2 p-2 bg-gray-50 rounded-lg border border-gray-100">
                                    Dapatkan link ini dari menu Info Grup -&gt; Undang via Tautan di WhatsApp.
                                </p>
                            </div>
                            <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-gray-700 border border-gray-300 bg-white hover:bg-gray-50 rounded-xl font-bold transition-colors">Batal</button>
                                <button type="submit" disabled={processing} className="px-6 py-2.5 text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold shadow-md shadow-emerald-200 transition-colors">
                                    {processing ? 'Loading...' : 'Ajukan Grup'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, idToDelete: null, groupName: '' })}
                onConfirm={executeDelete}
                title="Hapus Grup WA?"
                message={`Apakah Anda yakin ingin menghapus / membatalkan pengajuan grup "${confirmDialog.groupName}"?`}
                confirmText="Ya, Hapus"
                type="danger"
            />
        </div>
    );
}
