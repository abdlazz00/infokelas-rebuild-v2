import React, { useState } from 'react';
import { useForm, router, Link } from '@inertiajs/react';
import { ClipboardList, Plus, Edit, Trash2, X, Upload, Clock, Calendar, Users, MessageCircle, Send, Search, Eye, Download } from 'lucide-react';

export default function AssignmentList({ subject, classroom, assignments, waGroups }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingId, setEditingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // State untuk Modal View Detail Tugas
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState(null);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        classroom_id: classroom.id,
        subject_id: subject.id,
        title: '', description: '', deadline: '', require_submission: true, file_url: null, is_active: true, wa_group_id: '',
    });

    const openCreateModal = () => {
        setModalMode('create'); setEditingId(null); reset();
        setData(prev => ({ ...prev, classroom_id: classroom.id, subject_id: subject.id, require_submission: true, wa_group_id: '' }));
        clearErrors(); setIsModalOpen(true);
    };

    const openEditModal = (assignment) => {
        setModalMode('edit'); setEditingId(assignment.id);
        const formattedDeadline = assignment.deadline ? new Date(assignment.deadline).toISOString().slice(0, 16) : '';
        setData({
            classroom_id: classroom.id, subject_id: subject.id, title: assignment.title, description: assignment.description || '',
            deadline: formattedDeadline, require_submission: assignment.require_submission ?? true, file_url: null, is_active: assignment.is_active, wa_group_id: assignment.wa_group_id || '',
        });
        clearErrors(); setIsModalOpen(true);
    };

    const openDetailModal = (assignment) => {
        setSelectedAssignment(assignment);
        setIsDetailModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'create') {
            post(route('tenant.assignments.store'), { onSuccess: () => setIsModalOpen(false), forceFormData: true });
        } else {
            router.post(route('tenant.assignments.update', editingId), { _method: 'put', ...data }, { onSuccess: () => setIsModalOpen(false), forceFormData: true });
        }
    };

    const handleDelete = (id) => { if (confirm('Yakin ingin menghapus tugas ini?')) router.delete(route('tenant.assignments.destroy', id)); };
    const handleBroadcast = (id) => { if (confirm('Kirim ulang notifikasi WA?')) router.post(route('tenant.assignments.broadcast', id)); };

    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    // Logika Filter Pencarian Tugas
    const filteredAssignments = assignments.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.description && a.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div>
            {/* Header & Search */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-lg font-bold text-gray-800">Daftar Tugas & Latihan</h2>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <input
                            type="text" placeholder="Cari judul tugas..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 text-sm"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    </div>
                    <button onClick={openCreateModal} className="flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm shrink-0">
                        <Plus size={16} /> Buat Tugas Baru
                    </button>
                </div>
            </div>

            {/* Table */}
            {assignments.length === 0 ? (
                <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                    <ClipboardList size={56} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold">Belum Ada Tugas</h3>
                </div>
            ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Judul & Deadline</th>
                            <th className="px-6 py-4 font-bold w-40">Tipe Tugas</th>
                            <th className="px-6 py-4 font-bold text-right w-56">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                        {filteredAssignments.length === 0 ? (
                            <tr><td colSpan="3" className="px-6 py-8 text-center text-gray-500">Tugas tidak ditemukan untuk pencarian "{searchQuery}"</td></tr>
                        ) : (
                            filteredAssignments.map((assignment) => {
                                const isPastDeadline = new Date(assignment.deadline) < new Date();
                                return (
                                    <tr key={assignment.id} className="hover:bg-indigo-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex gap-3 items-center">
                                                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0 border border-indigo-100">
                                                    <ClipboardList size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 text-base">{assignment.title}</p>
                                                    <div className="flex items-center gap-1.5 mt-1 text-xs">
                                                        <Clock size={12} className={isPastDeadline ? 'text-red-500' : 'text-gray-400'} />
                                                        <span className={isPastDeadline ? 'text-red-600 font-medium' : 'text-gray-500'}>
                                                                {formatDate(assignment.deadline)}
                                                            </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 align-middle">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold ${assignment.require_submission ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'}`}>
                                                    {assignment.require_submission ? 'Wajib Kumpul' : 'Info Saja'}
                                                </span>
                                        </td>
                                        <td className="px-6 py-4 align-middle text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => openDetailModal(assignment)} title="Lihat Detail" className="p-1.5 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg"><Eye size={16} /></button>
                                                {assignment.wa_group_id && (
                                                    <button onClick={() => handleBroadcast(assignment.id)} title="Kirim Notif WA" className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg"><Send size={16} /></button>
                                                )}
                                                <button onClick={() => openEditModal(assignment)} title="Edit Tugas" className="p-1.5 text-gray-500 hover:text-indigo-600 bg-white border rounded-lg"><Edit size={16} /></button>
                                                <button onClick={() => handleDelete(assignment.id)} title="Hapus Tugas" className="p-1.5 text-gray-500 hover:text-red-600 bg-white border rounded-lg"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Form Tugas (Create/Edit) */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-indigo-50/50">
                            <h3 className="text-lg font-bold">{modalMode === 'create' ? 'Buat Tugas Baru' : 'Edit Tugas'}</h3>
                            <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-400"/></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div><label className="block text-sm font-semibold mb-1">Judul Tugas <span className="text-red-500">*</span></label><input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full border-gray-300 rounded-xl" required /></div>
                            <div><label className="block text-sm font-semibold mb-1">Deskripsi & Instruksi</label><textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-300 rounded-xl" rows="3"></textarea></div>
                            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                                <label className="block text-sm font-bold text-emerald-800 mb-1 flex items-center"><MessageCircle size={16} className="mr-2"/> Broadcast WA</label>
                                <select value={data.wa_group_id} onChange={e => setData('wa_group_id', e.target.value)} className="w-full border-emerald-200 rounded-lg text-sm">
                                    <option value="">-- Jangan Broadcast --</option>
                                    {waGroups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                                </select>
                            </div>
                            <div><label className="block text-sm font-semibold mb-1 flex items-center"><Calendar size={16} className="mr-2"/> Deadline <span className="text-red-500 ml-1">*</span></label><input type="datetime-local" value={data.deadline} onChange={e => setData('deadline', e.target.value)} className="w-full border-gray-300 rounded-xl" required /></div>
                            <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                                <input type="checkbox" id="req" checked={data.require_submission} onChange={e => setData('require_submission', e.target.checked)} className="rounded text-indigo-600" />
                                <label htmlFor="req" className="text-sm font-medium cursor-pointer">Siswa wajib mengumpulkan jawaban</label>
                            </div>
                            {modalMode === 'create' && (<div><label className="block text-sm font-semibold mb-1">Lampiran Soal (Opsional)</label><input type="file" onChange={e => setData('file_url', e.target.files[0])} className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700" /></div>)}
                            <div className="flex justify-end gap-3 pt-5 border-t">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 border rounded-xl font-bold">Batal</button>
                                <button type="submit" disabled={processing} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold">{processing ? 'Loading...' : 'Simpan'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal View Detail Tugas */}
            {isDetailModalOpen && selectedAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-indigo-50/50">
                            <h3 className="text-lg font-bold">Detail Tugas</h3>
                            <button onClick={() => setIsDetailModalOpen(false)}><X size={20} className="text-gray-400"/></button>
                        </div>
                        <div className="p-6">
                            <h4 className="text-xl font-bold mb-2">{selectedAssignment.title}</h4>

                            <div className="flex flex-col gap-2 mb-6">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold bg-indigo-100 text-indigo-800 border border-indigo-200 w-fit">
                                    <Clock size={16} /> Batas Waktu: {formatDate(selectedAssignment.deadline)}
                                </div>
                            </div>

                            <div className="mb-8">
                                <p className="text-sm font-bold text-gray-700 mb-2">Instruksi Tugas:</p>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm whitespace-pre-wrap min-h-[100px]">
                                    {selectedAssignment.description || <span className="italic text-gray-400">Tidak ada instruksi tambahan.</span>}
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
                                {selectedAssignment.file_url && (
                                    <a href={`/storage/${selectedAssignment.file_url}`} download className="flex justify-center items-center gap-2 px-5 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl font-bold transition-colors">
                                        <Download size={16}/> Unduh Soal
                                    </a>
                                )}
                                {selectedAssignment.require_submission && (
                                    <Link href={route('tenant.assignments.show', selectedAssignment.id)} className="flex justify-center items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors shadow-md shadow-indigo-200">
                                        <Users size={16}/> Cek Pengumpulan
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
