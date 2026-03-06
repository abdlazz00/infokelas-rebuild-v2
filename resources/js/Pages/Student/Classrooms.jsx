import React from 'react';
import StudentLayout from '@/Layouts/StudentLayout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { BookOpen, KeyRound, Building, User, ChevronRight } from 'lucide-react';

export default function StudentClassrooms({ auth, classrooms }) {
    const { flash, errors: pageErrors } = usePage().props;

    // Form Inertia untuk Join Kelas
    const { data, setData, post, processing, errors, reset } = useForm({
        code: '',
    });

    const handleJoinClass = (e) => {
        e.preventDefault();
        post(route('student.classrooms.join'), {
            onSuccess: () => reset('code'),
            preserveScroll: true
        });
    };

    return (
        <StudentLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Siswa</h2>}
        >
            <Head title="Kelas Saya" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Flash Messages (Success / Error dari Controller) */}
                    {flash?.success && (
                        <div className="p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl font-medium animate-fade-in">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl font-medium animate-fade-in">
                            {flash.error}
                        </div>
                    )}
                    {pageErrors?.code && (
                        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl font-medium animate-fade-in">
                            {pageErrors.code}
                        </div>
                    )}

                    {/* SECTION 1: Form Gabung Kelas */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-2xl border border-gray-100">
                        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50/30">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <KeyRound className="text-blue-600" size={20} /> Gabung Kelas Baru
                                </h3>
                                <p className="text-gray-600 text-sm mt-1">Masukkan kode kelas yang diberikan oleh guru atau dosen Anda.</p>
                            </div>

                            <form onSubmit={handleJoinClass} className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value.toUpperCase())}
                                        placeholder="Contoh: INF-Z3TGG"
                                        className="w-full sm:w-64 pl-4 pr-4 py-3 border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-gray-700 uppercase"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing || !data.code}
                                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {processing ? 'Memproses...' : 'Gabung Kelas'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* SECTION 2: Daftar Kelas yang Diikuti */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <BookOpen className="text-gray-500" size={24} /> Kelas Saya
                        </h3>

                        {classrooms.length === 0 ? (
                            <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-gray-300 shadow-sm">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                    <BookOpen size={32} />
                                </div>
                                <h4 className="text-lg font-bold text-gray-900 mb-2">Anda belum bergabung ke kelas mana pun</h4>
                                <p className="text-gray-500 max-w-sm mx-auto">Gunakan kolom di atas untuk memasukkan kode kelas dan mulai belajar.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {classrooms.map((classroom) => (
                                    <div key={classroom.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group flex flex-col h-full">
                                        {/* Card Header (Bisa dikasih warna/cover random nantinya) */}
                                        <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-600 p-5 flex items-start justify-between">
                                            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                                                {classroom.code}
                                            </span>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-6 flex-1 flex flex-col relative">
                                            {/* Avatar/Initial Icon mengambang */}
                                            <div className="w-14 h-14 bg-white border-4 border-white text-blue-600 bg-blue-50 rounded-xl flex items-center justify-center font-bold text-2xl absolute -top-8 shadow-sm">
                                                {classroom.name.charAt(0).toUpperCase()}
                                            </div>

                                            <h4 className="text-lg font-bold text-gray-900 mt-4 line-clamp-2 leading-tight">
                                                {classroom.name}
                                            </h4>

                                            <div className="mt-4 space-y-2 mb-6">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Building size={16} className="text-gray-400" />
                                                    <span className="line-clamp-1">{classroom.tenant?.name || 'Instansi Tidak Diketahui'}</span>
                                                </div>
                                            </div>

                                            {/* Spacer untuk mendorong tombol ke bawah */}
                                            <div className="flex-1"></div>

                                            {/* Tombol Masuk (Nanti dihubungkan ke Detail Kelas Siswa) */}
                                            <Link
                                                href={route('student.classrooms.show', classroom.id)}
                                                className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 group-hover:bg-blue-50 text-gray-700 group-hover:text-blue-700 border border-gray-200 group-hover:border-blue-200 rounded-xl font-semibold transition-colors mt-auto"
                                            >
                                                <span>Masuk Kelas</span>
                                                <ChevronRight size={18} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </StudentLayout>
    );
}
