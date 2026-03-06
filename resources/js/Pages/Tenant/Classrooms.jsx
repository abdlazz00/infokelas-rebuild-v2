import React, { useState } from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head, usePage, router } from '@inertiajs/react';
import { LayoutGrid, List as ListIcon, Plus, Search, BookOpen, Bug } from 'lucide-react';
import ClassroomCard from './ClassroomPartials/ClassroomCard';
import ClassroomModal from './ClassroomPartials/ClassroomModal';
import ConfirmModal from '@/Components/ConfirmModal';

export default function Classrooms({ classrooms }) {
    // 1. KITA TANGKAP PROPS FLASH DAN ERRORS DARI INERTIA
    const { flash, errors } = usePage().props;

    const [viewMode, setViewMode] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [selectedClassroom, setSelectedClassroom] = useState(null);
    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, idToDelete: null, className: '' });

    const openCreateModal = () => { setModalMode('create'); setSelectedClassroom(null); setIsModalOpen(true); };
    const openEditModal = (classroom) => { setModalMode('edit'); setSelectedClassroom(classroom); setIsModalOpen(true); };

    const triggerDelete = (id) => {
        const cls = classrooms.find(c => c.id === id);
        setConfirmDialog({ isOpen: true, idToDelete: id, className: cls?.name || 'Kelas ini' });
    };

    const executeDelete = () => {
        router.delete(route('tenant.classrooms.destroy', confirmDialog.idToDelete), {
            onSuccess: () => setConfirmDialog({ isOpen: false, idToDelete: null, className: '' })
        });
    };

    const filteredClassrooms = classrooms.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || (c.code && c.code.toLowerCase().includes(searchQuery.toLowerCase())));

    return (
        <TenantLayout>
            <Head title="Manajemen Kelas" />

            <div className="mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manajemen Kelas</h1>
                        <p className="text-gray-500 mt-1">Kelola daftar kelas, mata pelajaran, dan jadwal Anda di sini.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-white border border-gray-200 rounded-lg p-1 flex shadow-sm">
                            <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}><ListIcon size={18} /></button>
                            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}><LayoutGrid size={18} /></button>
                        </div>
                        <button onClick={openCreateModal} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-md shadow-blue-200 transition-all"><Plus size={18} /> Buat Kelas</button>
                    </div>
                </div>
                <div className="relative max-w-md mb-6">
                    <input type="text" placeholder="Cari nama atau kode kelas..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-11 pr-4 py-3 border-gray-300 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-all" />
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                </div>
            </div>

            {filteredClassrooms.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-2xl py-20 px-4 text-center shadow-sm">
                    <div className="w-20 h-20 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center mx-auto mb-4"><BookOpen size={40} /></div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Kelas</h3>
                    <p className="text-gray-500 max-w-sm mx-auto mb-6">Anda belum memiliki kelas atau kelas yang dicari tidak ditemukan.</p>
                    <button onClick={openCreateModal} className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-6 py-2.5 rounded-xl font-bold transition-colors">+ Buat Kelas Sekarang</button>
                </div>
            ) : (
                <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
                    {filteredClassrooms.map((classroom) => (<ClassroomCard key={classroom.id} classroom={classroom} viewMode={viewMode} onEdit={openEditModal} onDelete={triggerDelete} />))}
                </div>
            )}

            <ClassroomModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} mode={modalMode} classroomData={selectedClassroom} />

            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({
                    isOpen: false,
                    idToDelete: null,
                    className: ''
                })}
                onConfirm={executeDelete}
                title="Hapus Kelas?"
                message={`Apakah Anda yakin ingin menghapus kelas "${confirmDialog.className}"? Semua data di dalamnya akan ikut terhapus!`}
                confirmText="Ya, Hapus Kelas"
                type="danger"
            />

            {/* ========================================= */}
            {/* FLOATING DEBUGGER TRACKER UNTUK MELACAK ERROR */}
            {/* ========================================= */}
            <div className="fixed bottom-4 right-4 z-[9999] w-80 bg-slate-900 border-2 border-slate-700 rounded-xl shadow-2xl p-4 text-xs font-mono overflow-hidden">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-700 text-slate-300 font-bold uppercase tracking-wider">
                    <Bug size={16} className="text-emerald-400" /> System Log Tracker
                </div>

                <div className="mb-3">
                    <span className="text-emerald-400 font-bold block mb-1">Session Flash (Success/Error):</span>
                    {(!flash || (!flash.success && !flash.error)) ? (
                        <span className="text-slate-500 italic">Tidak ada flash session...</span>
                    ) : (
                        <pre className="text-slate-300 bg-slate-800 p-2 rounded-lg whitespace-pre-wrap overflow-x-auto">
                            {JSON.stringify(flash, null, 2)}
                        </pre>
                    )}
                </div>

                <div>
                    <span className="text-rose-400 font-bold block mb-1">Validation Errors:</span>
                    {Object.keys(errors || {}).length === 0 ? (
                        <span className="text-slate-500 italic">Tidak ada error validasi form...</span>
                    ) : (
                        <pre className="text-rose-300 bg-rose-950/30 border border-rose-900 p-2 rounded-lg whitespace-pre-wrap overflow-x-auto">
                            {JSON.stringify(errors, null, 2)}
                        </pre>
                    )}
                </div>
            </div>
            {/* ========================================= */}

        </TenantLayout>
    );
}
