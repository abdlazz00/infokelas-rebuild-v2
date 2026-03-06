import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { X, LayoutGrid } from 'lucide-react';

export default function ClassroomModal({ isOpen, onClose, mode, classroomData }) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
        is_active: true,
    });

    // Jalankan setiap kali modal dibuka atau data berubah
    useEffect(() => {
        if (isOpen) {
            clearErrors();
            if (mode === 'edit' && classroomData) {
                setData({
                    name: classroomData.name,
                    description: classroomData.description || '',
                    is_active: classroomData.is_active ?? true,
                });
            } else {
                reset();
                setData('is_active', true);
            }
        }
    }, [isOpen, mode, classroomData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (mode === 'create') {
            post(route('tenant.classrooms.store'), { onSuccess: () => onClose() });
        } else {
            put(route('tenant.classrooms.update', classroomData.id), { onSuccess: () => onClose() });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-zoom-in">
                <div className="px-6 py-4 border-b flex justify-between items-center bg-blue-50/50">
                    <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                        <LayoutGrid className="text-blue-600" size={20}/>
                        {mode === 'create' ? 'Buat Kelas Baru' : 'Edit Detail Kelas'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-white p-1 rounded-full shadow-sm hover:bg-gray-100 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Kelas <span className="text-red-500">*</span></label>
                        <input
                            type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                            className="w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deskripsi Singkat</label>
                        <textarea
                            value={data.description} onChange={e => setData('description', e.target.value)}
                            className="w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            rows="3" placeholder="Contoh: Kelas khusus mahasiswa angkatan 2024..."
                        ></textarea>
                    </div>

                    {mode === 'edit' && (
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 mt-2">
                            <input
                                type="checkbox" id="is_active" checked={data.is_active}
                                onChange={e => setData('is_active', e.target.checked)}
                                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                            />
                            <div>
                                <label htmlFor="is_active" className="text-sm font-bold text-gray-800 cursor-pointer block">Status Kelas Aktif</label>
                                <p className="text-xs text-gray-500">Nonaktifkan jika kelas sudah selesai atau lulus.</p>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 flex justify-end gap-3 pt-5 border-t border-gray-100">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl font-bold transition-colors">
                            Batal
                        </button>
                        <button type="submit" disabled={processing} className="px-6 py-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-bold disabled:opacity-50 shadow-lg shadow-blue-200 transition-all">
                            {processing ? 'Menyimpan...' : 'Simpan Kelas'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
