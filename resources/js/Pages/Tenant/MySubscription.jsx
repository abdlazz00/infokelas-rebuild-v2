import React from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head, Link } from '@inertiajs/react';
import { Package, BookOpen, Users, HardDrive, MessageCircle, ArrowUpRight } from 'lucide-react';

import UsageProgressBar from './SubscriptionPartials/UsageProgressBar';

export default function MySubscription({ subscription, usage }) {

    // Helper format rupiah
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    };

    return (
        <TenantLayout>
            <Head title="Langganan Saya" />

            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Langganan Saya</h1>
                <p className="text-gray-500 mt-1">Pantau paket aktif Anda dan sisa kuota penggunaan sistem InfoKelas.</p>
            </div>

            {!subscription ? (
                <div className="bg-white border-2 border-dashed border-gray-300 rounded-3xl py-16 text-center shadow-sm">
                    <Package size={56} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Belum Ada Paket Aktif</h3>
                    <p className="text-gray-500 mb-6">Akun Anda saat ini belum terhubung dengan paket langganan apapun.</p>
                    <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-blue-700">Hubungi Admin</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Kartu Informasi Paket Aktif */}
                    <div className="lg:col-span-1 bg-gradient-to-br from-slate-900 to-indigo-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

                        <div className="relative z-10">
                            <span className="bg-indigo-500/30 border border-indigo-400/30 text-indigo-100 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block">
                                Paket Saat Ini
                            </span>
                            <h2 className="text-3xl font-black mb-1">{subscription.name}</h2>
                            <p className="text-indigo-200 text-sm mb-8">{subscription.description || 'Paket pilihan Anda.'}</p>

                            <div className="mb-8">
                                <p className="text-sm text-indigo-200 mb-1">Biaya Berlangganan</p>
                                <p className="text-2xl font-bold">{formatRupiah(subscription.price_monthly)} <span className="text-sm font-normal text-indigo-300">/bulan</span></p>
                            </div>

                            <button className="w-full bg-white text-indigo-900 hover:bg-indigo-50 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                                <ArrowUpRight size={18} /> Upgrade Paket
                            </button>
                        </div>
                    </div>

                    {/* Statistik Penggunaan (Usage) */}
                    <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm flex flex-col">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Statistik Penggunaan (Usage)</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                            <UsageProgressBar
                                title="Kuota Kelas"
                                icon={BookOpen}
                                used={usage.classrooms}
                                limit={subscription.max_classrooms}
                                suffix="Kelas"
                            />

                            <UsageProgressBar
                                title="Kuota Siswa"
                                icon={Users}
                                used={usage.students}
                                limit={subscription.max_students}
                                suffix="Siswa"
                            />

                            <UsageProgressBar
                                title="Penyimpanan Data"
                                icon={HardDrive}
                                used={usage.storage_mb}
                                limit={subscription.storage_limit_mb}
                                suffix="MB"
                            />

                            <UsageProgressBar
                                title="Grup WhatsApp"
                                icon={MessageCircle}
                                used={usage.wa_groups}
                                limit={subscription.has_wa_integration ? subscription.max_wa_groups : 0}
                                suffix="Grup"
                            />
                        </div>
                    </div>

                </div>
            )}
        </TenantLayout>
    );
}
