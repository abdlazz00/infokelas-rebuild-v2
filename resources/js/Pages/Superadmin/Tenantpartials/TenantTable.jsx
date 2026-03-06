import React, { useState } from 'react';
import { Building2, MoreVertical, ShieldCheck, Eye, Ban } from 'lucide-react';

export default function TenantTable({ tenants, onSuspend }) {
    const [openDropdownId, setOpenDropdownId] = useState(null);

    const toggleDropdown = (id) => {
        if (openDropdownId === id) setOpenDropdownId(null);
        else setOpenDropdownId(id);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
    };

    return (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            {/* PERBAIKAN: Tambahkan min-h-[260px] agar dropdown tidak kepotong saat baris data sedikit */}
            <div className="overflow-x-auto min-h-[260px]">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-slate-50 text-slate-700 uppercase border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-4 font-bold">Instansi / Tenant</th>
                        <th className="px-6 py-4 font-bold">Email Kontak</th>
                        <th className="px-6 py-4 font-bold text-center">Total Kelas</th>
                        <th className="px-6 py-4 font-bold">Tgl Bergabung</th>
                        <th className="px-6 py-4 font-bold">Status</th>
                        <th className="px-6 py-4 font-bold text-center w-24">Aksi</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                    {tenants.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="px-6 py-16 text-center text-gray-500">
                                <Building2 size={56} className="mx-auto text-gray-300 mb-4" />
                                <p className="font-bold text-lg text-gray-900 mb-1">Belum Ada Tenant</p>
                                <p>Belum ada institusi atau sekolah yang mendaftar di aplikasi ini.</p>
                            </td>
                        </tr>
                    ) : (
                        tenants.map(tenant => (
                            <tr key={tenant.id} className="hover:bg-indigo-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700 flex items-center justify-center font-bold border border-indigo-200 shrink-0">
                                            {tenant.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-bold text-gray-900 text-base">{tenant.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium">{tenant.email}</td>
                                <td className="px-6 py-4 text-center">
                                        <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full border border-slate-200">
                                            {tenant.classrooms_count || 0} Kelas
                                        </span>
                                </td>
                                <td className="px-6 py-4">{formatDate(tenant.created_at)}</td>
                                <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                            <ShieldCheck size={14} /> Aktif
                                        </span>
                                </td>
                                <td className="px-6 py-4 text-center">

                                    {/* PERBAIKAN: Bungkus tombol dan dropdown di div ini agar rapi jatuhnya */}
                                    <div className="relative inline-block text-left">
                                        <button onClick={() => toggleDropdown(tenant.id)} className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors focus:outline-none">
                                            <MoreVertical size={20} />
                                        </button>

                                        {openDropdownId === tenant.id && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setOpenDropdownId(null)}></div>
                                                <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden py-1 animate-fade-in text-left">
                                                    <button onClick={() => { alert(`Detail ${tenant.name} akan segera hadir`); setOpenDropdownId(null); }} className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 font-medium">
                                                        <Eye size={16} className="text-indigo-600" /> Lihat Detail
                                                    </button>
                                                    <button onClick={() => { onSuspend(tenant); setOpenDropdownId(null); }} className="w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium border-t border-gray-50">
                                                        <Ban size={16} /> Suspend Akun
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
