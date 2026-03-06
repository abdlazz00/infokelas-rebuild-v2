import React from 'react';
import SuperadminLayout from '@/Layouts/SuperadminLayout';
import { Head } from '@inertiajs/react';
import { Building2, Users, BookOpen, Activity } from 'lucide-react';

export default function Dashboard({ stats }) {
    return (
        <SuperadminLayout>
            <Head title="Superadmin Dashboard" />

            <div className="py-8 md:py-12 p-4 md:p-8">
                <div className="max-w-7xl mx-auto space-y-6">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">SaaS Overview</h1>
                            <p className="text-gray-500 mt-1">Pantau performa dan pertumbuhan aplikasi InfoKelas secara *real-time*.</p>
                        </div>
                        <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-bold border border-indigo-100 flex items-center gap-2 shadow-sm">
                            <Activity size={18} className="animate-pulse" /> Sistem Berjalan Normal
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card Tenants */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full z-0"></div>
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Total Instansi (Tenant)</p>
                                    <p className="text-4xl font-black text-gray-900">{stats.tenants}</p>
                                </div>
                                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                                    <Building2 size={28} />
                                </div>
                            </div>
                        </div>

                        {/* Card Students */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 rounded-full z-0"></div>
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Total Siswa Terdaftar</p>
                                    <p className="text-4xl font-black text-gray-900">{stats.students}</p>
                                </div>
                                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                                    <Users size={28} />
                                </div>
                            </div>
                        </div>

                        {/* Card Classrooms */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full z-0"></div>
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Total Kelas Aktif</p>
                                    <p className="text-4xl font-black text-gray-900">{stats.classrooms}</p>
                                </div>
                                <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                                    <BookOpen size={28} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Placeholder for Next Feature */}
                    <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
                        <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Manajemen Tenant & Paket</h3>
                        <p className="text-gray-500 max-w-lg mx-auto mb-6">Di sinilah nanti Anda bisa melihat daftar sekolah yang mendaftar, memblokir akun yang menunggak bayaran, dan mengatur harga paket SaaS Anda.</p>
                        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold shadow hover:bg-slate-800 transition-colors">
                            Mulai Bangun Fitur Ini
                        </button>
                    </div>

                </div>
            </div>
        </SuperadminLayout>
    );
}
