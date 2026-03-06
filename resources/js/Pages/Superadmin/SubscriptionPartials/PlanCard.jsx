import React from 'react';
import { Check, X, Edit, Trash2, HardDrive, Users, BookOpen, MessageCircle } from 'lucide-react';

export default function PlanCard({ plan, onEdit, onDelete }) {
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    };

    const renderLimit = (value, suffix) => {
        if (value === -1) return <span className="font-bold text-gray-900">Tak Terbatas</span>;
        return <span className="font-bold text-gray-900">{value} {suffix}</span>;
    };

    return (
        <div className={`relative flex flex-col bg-white rounded-3xl border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden ${plan.is_active ? 'border-gray-200' : 'border-dashed border-gray-300 opacity-75'}`}>

            {/* Badge Status */}
            {!plan.is_active && (
                <div className="absolute top-0 right-0 bg-gray-500 text-white text-[10px] font-black px-3 py-1.5 rounded-bl-xl uppercase tracking-wider z-10">
                    Tidak Dijual
                </div>
            )}

            <div className="p-8 pb-6 border-b border-gray-100 flex-1">
                <h3 className="text-2xl font-black text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 min-h-[40px] leading-relaxed">{plan.description || 'Tidak ada deskripsi.'}</p>

                <div className="mt-6 flex items-end gap-1">
                    <span className="text-4xl font-black text-indigo-600 tracking-tight">{formatRupiah(plan.price_monthly)}</span>
                    <span className="text-gray-500 font-medium mb-1">/bulan</span>
                </div>
                {plan.price_annually > 0 && (
                    <p className="text-sm font-bold text-emerald-600 mt-2 bg-emerald-50 w-fit px-2.5 py-1 rounded-lg border border-emerald-100">
                        Atau {formatRupiah(plan.price_annually)} /tahun
                    </p>
                )}
            </div>

            <div className="p-8 pt-6 bg-gray-50/50 flex-1 flex flex-col">
                <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Benefit Paket:</p>
                <ul className="space-y-4 mb-8 flex-1">
                    <li className="flex items-start gap-3">
                        <BookOpen size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">Maksimal {renderLimit(plan.max_classrooms, 'Kelas')}</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Users size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">Maksimal {renderLimit(plan.max_students, 'Siswa')}</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <HardDrive size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">Kapasitas {renderLimit(plan.storage_limit_mb, 'MB')}</span>
                    </li>

                    {/* Logika Tampilan WhatsApp */}
                    {plan.has_wa_integration ? (
                        <li className="flex items-start gap-3">
                            <MessageCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">
                                Integrasi WA ({renderLimit(plan.max_wa_groups, 'Grup')})
                            </span>
                        </li>
                    ) : (
                        <li className="flex items-start gap-3 opacity-50">
                            <X size={18} className="text-red-400 shrink-0 mt-0.5" />
                            <span className="text-gray-500 text-sm line-through decoration-gray-300">Tanpa Integrasi WA</span>
                        </li>
                    )}
                </ul>

                {/* Tombol Aksi */}
                <div className="flex gap-2 pt-4 border-t border-gray-200 mt-auto">
                    <button onClick={() => onEdit(plan)} className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-indigo-100 text-indigo-700 hover:bg-indigo-50 hover:border-indigo-200 py-2.5 rounded-xl font-bold transition-colors">
                        <Edit size={16} /> Edit Paket
                    </button>
                    <button onClick={() => onDelete(plan)} className="p-2.5 bg-white border-2 border-red-100 text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-xl transition-colors">
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
