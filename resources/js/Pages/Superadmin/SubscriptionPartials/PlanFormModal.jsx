import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { X, Info } from 'lucide-react';

export default function PlanFormModal({ isOpen, onClose, mode, planData }) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
        price_monthly: 0,
        price_annually: 0,
        max_classrooms: 1,
        max_students: 20,
        storage_limit_mb: 250,
        has_wa_integration: false,
        max_wa_groups: 0,
        is_active: true,
    });

    useEffect(() => {
        if (isOpen) {
            clearErrors();
            if (mode === 'edit' && planData) {
                setData({
                    name: planData.name,
                    description: planData.description || '',
                    price_monthly: Number(planData.price_monthly),
                    price_annually: Number(planData.price_annually),
                    max_classrooms: planData.max_classrooms,
                    max_students: planData.max_students,
                    storage_limit_mb: planData.storage_limit_mb,
                    has_wa_integration: planData.has_wa_integration,
                    max_wa_groups: planData.max_wa_groups,
                    is_active: planData.is_active,
                });
            } else {
                reset();
            }
        }
    }, [isOpen, mode, planData]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // PERBAIKAN: Menambahkan awalan "superadmin." pada pemanggilan route
        if (mode === 'create') {
            post(route('superadmin.subscription-plans.store'), {
                onSuccess: () => onClose(),
                preserveScroll: true
            });
        } else {
            put(route('superadmin.subscription-plans.update', planData.id), {
                onSuccess: () => onClose(),
                preserveScroll: true
            });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-zoom-in my-8">

                <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50 sticky top-0 z-10">
                    <h3 className="text-xl font-black text-gray-900">
                        {mode === 'create' ? 'Buat Paket Baru' : 'Edit Paket Langganan'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-900 bg-white p-1.5 rounded-full hover:bg-gray-200 transition-colors"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="space-y-6">
                        {/* Nama & Deskripsi */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-1">Nama Paket <span className="text-red-500">*</span></label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} required placeholder="Contoh: Paket Pro" className={`w-full rounded-xl shadow-sm focus:ring-indigo-500 font-bold ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-indigo-500'}`} />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-1">Deskripsi Singkat</label>
                                <textarea value={data.description} onChange={e => setData('description', e.target.value)} rows="2" placeholder="Cocok untuk bimbel ukuran sedang..." className={`w-full rounded-xl shadow-sm focus:ring-indigo-500 text-sm ${errors.description ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-indigo-500'}`}></textarea>
                                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Harga */}
                        <div>
                            <h4 className="font-bold text-gray-900 mb-3">Pengaturan Harga (Rp)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Harga Bulanan</label>
                                    <input type="number" min="0" value={data.price_monthly} onChange={e => setData('price_monthly', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm" />
                                    {errors.price_monthly && <p className="text-red-500 text-xs mt-1">{errors.price_monthly}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Harga Tahunan</label>
                                    <input type="number" min="0" value={data.price_annually} onChange={e => setData('price_annually', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm" />
                                    {errors.price_annually && <p className="text-red-500 text-xs mt-1">{errors.price_annually}</p>}
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Limitasi Benefit */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-bold text-gray-900">Batasan Sistem (Limitasi)</h4>
                                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg font-bold flex items-center gap-1"><Info size={14}/> Isi -1 untuk Tak Terbatas</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Maks Kelas</label>
                                    <input type="number" value={data.max_classrooms} onChange={e => setData('max_classrooms', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm font-mono" />
                                    {errors.max_classrooms && <p className="text-red-500 text-xs mt-1">{errors.max_classrooms}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Maks Siswa</label>
                                    <input type="number" value={data.max_students} onChange={e => setData('max_students', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm font-mono" />
                                    {errors.max_students && <p className="text-red-500 text-xs mt-1">{errors.max_students}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Storage (MB)</label>
                                    <input type="number" value={data.storage_limit_mb} onChange={e => setData('storage_limit_mb', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm font-mono" />
                                    {errors.storage_limit_mb && <p className="text-red-500 text-xs mt-1">{errors.storage_limit_mb}</p>}
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Fitur WA & Status */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <div>
                                <label className="flex items-center gap-3 cursor-pointer mb-3">
                                    <input type="checkbox" checked={data.has_wa_integration} onChange={e => setData('has_wa_integration', e.target.checked)} className="w-5 h-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                                    <span className="font-bold text-gray-800">Aktifkan Fitur WhatsApp</span>
                                </label>

                                {data.has_wa_integration && (
                                    <div className="pl-8 animate-fade-in">
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Batas Maksimal Grup WA (-1 = Unlimited)</label>
                                        <input type="number" value={data.max_wa_groups} onChange={e => setData('max_wa_groups', e.target.value)} className="w-full rounded-xl border-gray-300 shadow-sm text-sm" />
                                        {errors.max_wa_groups && <p className="text-red-500 text-xs mt-1">{errors.max_wa_groups}</p>}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                                    <div>
                                        <span className="font-bold text-gray-800 block">Status Paket Dijual</span>
                                        <span className="text-xs text-gray-500">Uncheck jika paket tidak ditawarkan.</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-gray-100 sticky bottom-0 bg-white">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-gray-700 border-2 border-gray-200 bg-white hover:bg-gray-50 rounded-xl font-bold transition-colors">Batal</button>
                        <button type="submit" disabled={processing} className="px-6 py-2.5 text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold shadow-md shadow-indigo-200 transition-all">
                            {processing ? 'Menyimpan...' : 'Simpan Paket'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
