import React, { useState } from 'react';
import { useForm, router, Link } from '@inertiajs/react';
import { BookOpen, Plus, Edit, Trash2, X, Search, Filter } from 'lucide-react';

// 1. IMPORT KOMPONEN CONFIRM MODAL KITA
import ConfirmModal from '@/Components/ConfirmModal';

export default function SubjectList({ classroom, subjects }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingId, setEditingId] = useState(null);

    // State untuk Filter & Search
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterSemester, setFilterSemester] = useState('all');
    const [filterLecturer, setFilterLecturer] = useState('all');

    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        idToDelete: null,
        subjectName: ''
    });

    const { data, setData, post, put, processing, clearErrors, reset } = useForm({
        classroom_id: classroom.id,
        name: '',
        code: '',
        sks: 0,
        lecturer: '',
        semester: 1,
        is_active: true,
    });

    const openCreateModal = () => {
        setModalMode('create');
        setEditingId(null);
        reset();
        setData(prev => ({ ...prev, classroom_id: classroom.id, is_active: true, semester: 1, sks: 0 }));
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (subject) => {
        setModalMode('edit');
        setEditingId(subject.id);
        setData({
            classroom_id: classroom.id,
            name: subject.name,
            code: subject.code || '',
            sks: subject.sks || 0,
            lecturer: subject.lecturer || '',
            semester: subject.semester || 1,
            is_active: subject.is_active,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'create') {
            post(route('tenant.subjects.store'), { onSuccess: () => setIsModalOpen(false) });
        } else {
            put(route('tenant.subjects.update', editingId), { onSuccess: () => setIsModalOpen(false) });
        }
    };

    // 3. FUNGSI UNTUK MEMUNCULKAN MODAL (Bukan langsung hapus)
    const triggerDelete = (subject) => {
        setConfirmDialog({
            isOpen: true,
            idToDelete: subject.id,
            subjectName: subject.name
        });
    };

    // 4. FUNGSI EKSEKUSI HAPUS (Dijalankan saat klik "Ya, Hapus Mapel")
    const executeDelete = () => {
        router.delete(route('tenant.subjects.destroy', confirmDialog.idToDelete), {
            onSuccess: () => {
                setConfirmDialog({ isOpen: false, idToDelete: null, subjectName: '' });
            }
        });
    };

    // Ekstrak data unik untuk Dropdown Filter
    const uniqueSemesters = [...new Set(subjects.map(s => s.semester))].filter(Boolean).sort((a, b) => a - b);
    const uniqueLecturers = [...new Set(subjects.map(s => s.lecturer))].filter(Boolean).sort();

    // Logika Filtering
    const filteredSubjects = subjects.filter(subject => {
        const matchSearch = subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (subject.code && subject.code.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchStatus = filterStatus === 'all' ? true :
            (filterStatus === 'active' ? subject.is_active : !subject.is_active);
        const matchSemester = filterSemester === 'all' ? true : subject.semester.toString() === filterSemester.toString();
        const matchLecturer = filterLecturer === 'all' ? true : subject.lecturer === filterLecturer;

        return matchSearch && matchStatus && matchSemester && matchLecturer;
    });

    return (
        <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h2 className="text-lg font-bold text-gray-800">Daftar Mata Kuliah</h2>
                <button onClick={openCreateModal} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shrink-0">
                    <Plus size={16} /> Tambah Matkul
                </button>
            </div>

            {/* BARIS FILTER & SEARCH */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 flex flex-col lg:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                        type="text" placeholder="Cari nama atau kode matkul..."
                        value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border-gray-300 rounded-lg text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border-gray-300 rounded-lg text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white">
                        <option value="all">Semua Status</option>
                        <option value="active">Aktif</option>
                        <option value="inactive">Nonaktif</option>
                    </select>
                    <select value={filterSemester} onChange={e => setFilterSemester(e.target.value)} className="border-gray-300 rounded-lg text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white">
                        <option value="all">Semua Semester</option>
                        {uniqueSemesters.map(sem => <option key={sem} value={sem}>Semester {sem}</option>)}
                    </select>
                    <select value={filterLecturer} onChange={e => setFilterLecturer(e.target.value)} className="border-gray-300 rounded-lg text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white">
                        <option value="all">Semua Pengajar</option>
                        {uniqueLecturers.map(lec => <option key={lec} value={lec}>{lec}</option>)}
                    </select>
                </div>
            </div>

            {/* KARTU MATA PELAJARAN */}
            {filteredSubjects.length === 0 ? (
                <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-xl">
                    <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Pelajaran Tidak Ditemukan</h3>
                    <p>Coba sesuaikan filter pencarian Anda atau tambahkan mata pelajaran baru.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {filteredSubjects.map((subject) => (
                        <div key={subject.id} className={`border rounded-xl p-5 hover:shadow-md transition-shadow group relative overflow-hidden ${subject.is_active ? 'bg-white' : 'bg-gray-50 opacity-75'}`}>
                            {!subject.is_active && (
                                <div className="absolute top-0 right-0 bg-gray-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase">Nonaktif</div>
                            )}
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{subject.name}</h3>
                                    <p className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 w-fit mt-1">{subject.code || 'NO-CODE'}</p>
                                </div>
                                <div className="flex gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => openEditModal(subject)} className="p-1.5 text-gray-500 hover:text-blue-600 bg-white shadow-sm border rounded-lg transition-colors"><Edit size={16} /></button>

                                    {/* 5. UBAH TOMBOL DELETE UNTUK MEMANGGIL TRIGGER MODAL */}
                                    <button onClick={() => triggerDelete(subject)} className="p-1.5 text-gray-500 hover:text-red-600 bg-white shadow-sm border rounded-lg transition-colors"><Trash2 size={16} /></button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-5 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                <div><span className="font-medium text-gray-400 text-xs block uppercase">Pengajar</span> {subject.lecturer || '-'}</div>
                                <div><span className="font-medium text-gray-400 text-xs block uppercase">Semester</span> {subject.semester}</div>
                                <div><span className="font-medium text-gray-400 text-xs block uppercase">Bobot SKS</span> {subject.sks > 0 ? `${subject.sks} SKS` : '-'}</div>
                                <div>
                                    <span className="font-medium text-gray-400 text-xs block uppercase">Status</span>
                                    <span className={`inline-flex items-center gap-1.5 ${subject.is_active ? 'text-emerald-600' : 'text-gray-500'}`}>
                                        <span className={`w-2 h-2 rounded-full ${subject.is_active ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                                        {subject.is_active ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </div>
                            </div>

                            <Link href={route('tenant.subjects.show', subject.id)} className="flex items-center justify-center w-full py-2 bg-white border border-gray-200 text-blue-600 font-bold text-sm rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors shadow-sm">
                                Kelola Materi & Tugas &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            {/* MODAL FORM MATA PELAJARAN */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-zoom-in">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900">{modalMode === 'create' ? 'Tambah Mata Pelajaran Baru' : 'Edit Mata Pelajaran'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-white p-1 rounded-full"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Mata Pelajaran <span className="text-red-500">*</span></label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500" required placeholder="Contoh: Basis Data II" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Kode Kelas</label>
                                    <input type="text" value={data.code} onChange={e => setData('code', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm font-mono uppercase" placeholder="IS6789" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Pengajar</label>
                                    <input type="text" value={data.lecturer} onChange={e => setData('lecturer', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm" placeholder="Nama Dosen/Guru" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Bobot SKS</label>
                                    <input type="number" min="0" value={data.sks} onChange={e => setData('sks', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Semester</label>
                                    <input type="number" min="1" value={data.semester} onChange={e => setData('semester', e.target.value)} className="w-full border-gray-300 rounded-xl shadow-sm" />
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100 mt-2">
                                <input type="checkbox" id="is_active" checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer" />
                                <div>
                                    <label htmlFor="is_active" className="text-sm font-bold text-gray-800 cursor-pointer block">Mata Pelajaran Aktif</label>
                                    <p className="text-xs text-gray-500">Mata pelajaran nonaktif tidak akan muncul di opsi pembuatan Jadwal Kelas.</p>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-gray-700 border border-gray-300 bg-white hover:bg-gray-50 rounded-xl font-bold transition-colors">Batal</button>
                                <button type="submit" disabled={processing} className="px-6 py-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-bold shadow-md shadow-blue-200 transition-colors">
                                    {processing ? 'Menyimpan...' : 'Simpan Data'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, idToDelete: null, subjectName: '' })}
                onConfirm={executeDelete}
                title="Hapus Mata Pelajaran?"
                message={`Apakah Anda yakin ingin menghapus mata pelajaran "${confirmDialog.subjectName}"? Semua materi dan tugas di dalamnya akan ikut terhapus permanen.`}
                confirmText="Ya, Hapus Mapel"
                type="danger"
            />
        </div>
    );
}
