import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import { CalendarDays, Plus, Edit, Trash2, X, Clock, MapPin } from 'lucide-react';

// 1. IMPORT KOMPONEN CONFIRM MODAL
import ConfirmModal from '@/Components/ConfirmModal';

export default function ScheduleList({ classroom, subjects, schedules }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingId, setEditingId] = useState(null);

    // ==================================================
    // 2. STATE KHUSUS UNTUK CONFIRM MODAL
    // ==================================================
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        idToDelete: null,
    });

    const { data, setData, post, put, processing, clearErrors, reset } = useForm({
        classroom_id: classroom.id,
        subject_id: '',
        day_of_week: 1,
        start_time: '',
        end_time: '',
        room: '',
    });

    const daysMap = { 1: 'Senin', 2: 'Selasa', 3: 'Rabu', 4: 'Kamis', 5: 'Jumat', 6: 'Sabtu', 7: 'Minggu' };

    const openCreateModal = () => {
        setModalMode('create'); setEditingId(null); reset(); clearErrors();
        setData(prev => ({ ...prev, classroom_id: classroom.id, day_of_week: 1 }));
        const activeSubjects = subjects.filter(s => s.is_active);
        if (activeSubjects.length > 0) setData('subject_id', activeSubjects[0].id);
        setIsModalOpen(true);
    };

    const openEditModal = (schedule) => {
        setModalMode('edit'); setEditingId(schedule.id); clearErrors();
        const formatTime = (timeStr) => timeStr ? timeStr.substring(0, 5) : '';
        setData({
            classroom_id: classroom.id, subject_id: schedule.subject_id, day_of_week: schedule.day_of_week,
            start_time: formatTime(schedule.start_time), end_time: formatTime(schedule.end_time), room: schedule.room || '',
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'create') post(route('tenant.schedules.store'), { onSuccess: () => setIsModalOpen(false) });
        else put(route('tenant.schedules.update', editingId), { onSuccess: () => setIsModalOpen(false) });
    };

    // 3. FUNGSI UNTUK MEMUNCULKAN MODAL HAPUS
    const triggerDelete = (id) => {
        setConfirmDialog({
            isOpen: true,
            idToDelete: id
        });
    };

    // 4. FUNGSI EKSEKUSI HAPUS
    const executeDelete = () => {
        router.delete(route('tenant.schedules.destroy', confirmDialog.idToDelete), {
            onSuccess: () => {
                setConfirmDialog({ isOpen: false, idToDelete: null });
            }
        });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-800">Jadwal Pelajaran Mingguan</h2>
                <button onClick={openCreateModal} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                    <Plus size={16} /> Atur Jadwal
                </button>
            </div>

            {schedules.length === 0 ? (
                <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-xl">
                    <CalendarDays size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Belum Ada Jadwal</h3>
                    <p>Pastikan Anda sudah membuat Mata Pelajaran terlebih dahulu sebelum mengatur jadwal.</p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Hari</th>
                            <th className="px-6 py-4 font-bold">Waktu</th>
                            <th className="px-6 py-4 font-bold">Mata Pelajaran</th>
                            <th className="px-6 py-4 font-bold">Ruangan</th>
                            <th className="px-6 py-4 font-bold text-right">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                        {schedules.map(schedule => (
                            <tr key={schedule.id} className="hover:bg-blue-50/50 transition-colors">
                                <td className="px-6 py-4 font-semibold text-gray-900">{daysMap[schedule.day_of_week]}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 text-blue-700 bg-blue-50 w-fit px-2 py-1 rounded font-mono font-medium border border-blue-100">
                                        <Clock size={14}/> {schedule.start_time.substring(0,5)} - {schedule.end_time.substring(0,5)}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900">{schedule.subject?.name}</p>
                                    <p className="text-xs text-gray-500">{schedule.subject?.lecturer || 'Pengajar belum diatur'}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-2 py-1 rounded w-fit border border-gray-200">
                                        <MapPin size={14} className="text-gray-400"/> {schedule.room || '-'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button onClick={() => openEditModal(schedule)} className="p-1.5 text-gray-400 hover:text-blue-600 bg-white border border-gray-200 rounded-lg"><Edit size={16} /></button>

                                        {/* 5. TOMBOL DELETE MEMANGGIL triggerDelete */}
                                        <button onClick={() => triggerDelete(schedule.id)} className="p-1.5 text-gray-400 hover:text-red-600 bg-white border border-gray-200 rounded-lg"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Jadwal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-zoom-in">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900">{modalMode === 'create' ? 'Atur Jadwal Baru' : 'Edit Jadwal'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mata Pelajaran <span className="text-red-500">*</span></label>
                                <select value={data.subject_id} onChange={e => setData('subject_id', e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm" required>
                                    <option value="" disabled>Pilih Mata Pelajaran...</option>
                                    {subjects.filter(s => s.is_active).map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Hari <span className="text-red-500">*</span></label>
                                    <select value={data.day_of_week} onChange={e => setData('day_of_week', e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm">
                                        <option value={1}>Senin</option><option value={2}>Selasa</option><option value={3}>Rabu</option><option value={4}>Kamis</option><option value={5}>Jumat</option><option value={6}>Sabtu</option><option value={7}>Minggu</option>
                                    </select>
                                </div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Ruangan / Kelas</label><input type="text" value={data.room} onChange={e => setData('room', e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm" placeholder="Contoh: Lab 1" /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jam Mulai <span className="text-red-500">*</span></label><input type="time" value={data.start_time} onChange={e => setData('start_time', e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm" required /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Jam Selesai <span className="text-red-500">*</span></label><input type="time" value={data.end_time} onChange={e => setData('end_time', e.target.value)} className="w-full border-gray-300 rounded-lg shadow-sm" required /></div>
                            </div>
                            <div className="mt-8 flex justify-end gap-3 pt-4 border-t">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded-lg">Batal</button>
                                <button type="submit" disabled={processing} className="px-4 py-2 text-white bg-blue-600 rounded-lg shadow">Simpan Jadwal</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}


            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, idToDelete: null })}
                onConfirm={executeDelete}
                title="Hapus Jadwal?"
                message="Apakah Anda yakin ingin menghapus jadwal mata pelajaran ini?"
                confirmText="Hapus Jadwal"
                type="danger"
            />
        </div>
    );
}
