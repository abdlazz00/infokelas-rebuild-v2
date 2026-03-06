import TenantLayout from "@/Layouts/TenantLayout.jsx";
import { Head, Link } from '@inertiajs/react';
import { BookOpen, Users, ClipboardList, GraduationCap, ChevronRight } from 'lucide-react';

export default function Dashboard({ auth, stats }) {
    return (
        <TenantLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Guru</h2>}
        >
            <Head title="Dashboard Guru" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                        <h3 className="text-3xl font-bold mb-2 relative z-10">Selamat datang kembali, {auth.user.name}! 👋</h3>
                        <p className="text-blue-100 mb-6 max-w-xl relative z-10">Berikut adalah ringkasan aktivitas kelas dan siswa Anda hari ini. Kelola semuanya dari satu tempat dengan mudah.</p>

                        <Link href={route('tenant.classrooms.index')} className="inline-flex items-center gap-2 bg-white text-indigo-700 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm relative z-10">
                            Kelola Kelas Sekarang <ChevronRight size={18} />
                        </Link>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                                <GraduationCap size={32} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Kelas</p>
                                <p className="text-3xl font-black text-gray-900">{stats.classrooms}</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                                <Users size={32} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Siswa</p>
                                <p className="text-3xl font-black text-gray-900">{stats.students}</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
                                <BookOpen size={32} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Mata Pelajaran</p>
                                <p className="text-3xl font-black text-gray-900">{stats.subjects}</p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
                                <ClipboardList size={32} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Tugas</p>
                                <p className="text-3xl font-black text-gray-900">{stats.assignments}</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </TenantLayout>
    );
}
