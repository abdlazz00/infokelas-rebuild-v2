import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import { FileText, Plus, Edit, Trash2, X, Link as LinkIcon, Upload, Globe, MessageCircle, Send, Search, Eye, Download } from 'lucide-react';

export default function MaterialList({ subject, classroom, materials, waGroups }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingId, setEditingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedMaterial, setSelectedMaterial] = useState(null);

    const { data, setData, post, processing, clearErrors } = useForm({
        classroom_id: classroom.id,
        subject_id: subject.id,
        title: '',
        description: '',
        type: 'file',
        link_url: '',
        file_path: null,
        wa_group_id: '',
    });

    const openCreateModal = () => {
        setModalMode('create');
        setEditingId(null);
        setData({ classroom_id: classroom.id, subject_id: subject.id, title: '', description: '', type: 'file', link_url: '', file_path: null, wa_group_id: '' });
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (material) => {
        setModalMode('edit');
        setEditingId(material.id);
        setData({
            classroom_id: classroom.id, subject_id: subject.id, title: material.title, description: material.description || '',
            type: material.link_url ? 'link' : 'file', link_url: material.link_url || '', file_path: null, wa_group_id: material.wa_group_id || '',
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const openDetailModal = (material) => {
        setSelectedMaterial(material);
        setIsDetailModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'create') {
            post(route('tenant.materials.store'), { onSuccess: () => setIsModalOpen(false), forceFormData: true });
        } else {
            router.post(route('tenant.materials.update', editingId), { _method: 'put', ...data }, { onSuccess: () => setIsModalOpen(false), forceFormData: true });
        }
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus materi ini?')) router.delete(route('tenant.materials.destroy', id));
    };

    const handleBroadcast = (id) => {
        if (confirm('Kirim ulang notifikasi WhatsApp?')) router.post(route('tenant.materials.broadcast', id));
    };

    const filteredMaterials = materials.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.description && m.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div>
            {/* Header & Search */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-lg font-bold text-gray-800">Daftar Materi Kuliah</h2>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <input
                            type="text" placeholder="Cari judul materi..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border-gray-300 rounded-lg shadow-sm focus:border-blue-500 text-sm"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    </div>
                    <button onClick={openCreateModal} className="flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm shrink-0">
                        <Plus size={16} /> Tambah Materi
                    </button>
                </div>
            </div>

            {/* Table */}
            {materials.length === 0 ? (
                <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                    <FileText size={56} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Belum Ada Materi</h3>
                </div>
            ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Judul Materi</th>
                            <th className="px-6 py-4 font-bold w-32">Jenis</th>
                            <th className="px-6 py-4 font-bold text-right w-56">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                        {filteredMaterials.length === 0 ? (
                            <tr><td colSpan="3" className="px-6 py-8 text-center text-gray-500">Materi tidak ditemukan.</td></tr>
                        ) : (
                            filteredMaterials.map((material) => (
                                <tr key={material.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex gap-3 items-center">
                                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0 border border-blue-100">
                                                {material.link_url ? <Globe size={20} /> : <FileText size={20} />}
                                            </div>
                                            <p className="font-bold text-gray-900 text-base">{material.title}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 align-middle">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold ${material.link_url ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {material.link_url ? 'Link Tautan' : 'Dokumen'}
                                            </span>
                                    </td>
                                    <td className="px-6 py-4 align-middle text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => openDetailModal(material)} title="Lihat Detail" className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg"><Eye size={16} /></button>
                                            {material.wa_group_id && (
                                                <button onClick={() => handleBroadcast(material.id)} title="Kirim Notif WA" className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg"><Send size={16} /></button>
                                            )}
                                            <button onClick={() => openEditModal(material)} className="p-1.5 text-gray-500 hover:text-blue-600 bg-white border rounded-lg"><Edit size={16} /></button>
                                            <button onClick={() => handleDelete(material.id)} className="p-1.5 text-gray-500 hover:text-red-600 bg-white border rounded-lg"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Create/Edit Material */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50/50">
                            <h3 className="text-lg font-bold">{modalMode === 'create' ? 'Tambah Materi' : 'Edit Materi'}</h3>
                            <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-400"/></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-4 mb-4">
                                <div><label className="block text-sm font-semibold mb-1">Judul Materi</label><input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full border-gray-300 rounded-xl" required /></div>
                                <div><label className="block text-sm font-semibold mb-1">Deskripsi</label><textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-300 rounded-xl" rows="3"></textarea></div>

                                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 mt-2">
                                    <label className="block text-sm font-bold text-emerald-800 mb-1.5 flex items-center gap-2"><MessageCircle size={16}/> Broadcast WA</label>
                                    <select value={data.wa_group_id} onChange={e => setData('wa_group_id', e.target.value)} className="w-full border-emerald-200 rounded-lg text-sm">
                                        <option value="">-- Jangan Broadcast --</option>
                                        {waGroups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-lg">
                                <button type="button" onClick={() => setData('type', 'file')} className={`flex-1 py-2 text-sm font-bold rounded-lg ${data.type === 'file' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}>File</button>
                                <button type="button" onClick={() => setData('type', 'link')} className={`flex-1 py-2 text-sm font-bold rounded-lg ${data.type === 'link' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}>Link</button>
                            </div>
                            {data.type === 'file' ? (
                                <input type="file" onChange={e => setData('file_path', e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700" />
                            ) : (
                                <input type="url" value={data.link_url} onChange={e => setData('link_url', e.target.value)} placeholder="https://..." className="w-full border-gray-300 rounded-xl" />
                            )}
                            <div className="mt-8 flex justify-end gap-3 pt-5 border-t">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-gray-700 border rounded-xl font-bold">Batal</button>
                                <button type="submit" disabled={processing} className="px-6 py-2 text-white bg-blue-600 rounded-xl font-bold">{processing ? 'Menyimpan...' : 'Simpan'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal View Detail */}
            {isDetailModalOpen && selectedMaterial && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-blue-50/50">
                            <h3 className="text-lg font-bold">Detail Materi</h3>
                            <button onClick={() => setIsDetailModalOpen(false)}><X size={20} className="text-gray-400"/></button>
                        </div>
                        <div className="p-6">
                            <h4 className="text-xl font-bold mb-3">{selectedMaterial.title}</h4>
                            <div className="mb-8">
                                <p className="text-sm font-bold text-gray-700 mb-2">Deskripsi Materi:</p>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm whitespace-pre-wrap min-h-[100px]">
                                    {selectedMaterial.description || <span className="italic text-gray-400">Tidak ada deskripsi.</span>}
                                </div>
                            </div>
                            <div className="flex justify-end pt-4 border-t border-gray-100">
                                {selectedMaterial.link_url ? (
                                    <a href={selectedMaterial.link_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors">
                                        <LinkIcon size={16}/> Buka Tautan
                                    </a>
                                ) : (
                                    // PERUBAHAN ADA DI BARIS INI: Tambah atribut `download` dan hapus `target="_blank"`
                                    <a href={`/storage/${selectedMaterial.file_path}`} download className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors">
                                        <Download size={16}/> Unduh Materi
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
