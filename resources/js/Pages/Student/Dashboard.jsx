import StudentLayout from '@/Layouts/StudentLayout';
import { Head, Link } from '@inertiajs/react';
import { Clock, BookOpen, AlertCircle, ChevronRight, Calendar } from 'lucide-react';

export default function Dashboard({ auth, totalClassrooms, upcomingAssignments }) {
    const formatDate = (dateString) => {
        const options = { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    };

    return (
        <StudentLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Beranda Belajar</h2>}
        >
            <Head title="Dashboard Siswa" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-2">Halo, {auth.user.name}! 🎓</h3>
                            <p className="text-teal-50 max-w-xl">Siap untuk belajar hari ini? Anda saat ini tergabung dalam <strong>{totalClassrooms} kelas</strong>. Cek jadwal dan materi terbaru Anda sekarang.</p>
                        </div>

                        <Link href={route('student.classrooms.index')} className="shrink-0 flex items-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm relative z-10">
                            <BookOpen size={20} /> Lihat Kelas Saya
                        </Link>
                    </div>

                    {/* Deadline Reminder Section */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
                            <AlertCircle className="text-orange-500" size={24} />
                            <h3 className="text-lg font-bold text-gray-900">Tugas Terdekat (Upcoming Deadlines)</h3>
                        </div>

                        <div className="p-6">
                            {upcomingAssignments.length === 0 ? (
                                <div className="text-center py-10">
                                    <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle size={32} />
                                    </div>
                                    <p className="font-bold text-gray-900">Hore! Tidak ada tugas mendesak.</p>
                                    <p className="text-gray-500 text-sm">Semua tugas sudah beres atau belum ada tugas baru.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {upcomingAssignments.map(assignment => (
                                        <div key={assignment.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-orange-100 bg-orange-50/30 rounded-xl hover:bg-orange-50 transition-colors gap-4">
                                            <div className="flex items-start gap-4">
                                                <div className="bg-orange-100 text-orange-600 p-3 rounded-lg mt-1 sm:mt-0">
                                                    <Calendar size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900">{assignment.title}</h4>
                                                    <p className="text-sm text-gray-600">{assignment.subject?.name} • {assignment.classroom?.name}</p>
                                                    <p className="text-sm font-bold text-orange-600 mt-1 flex items-center gap-1">
                                                        <Clock size={14} /> Batas Waktu: {formatDate(assignment.deadline)}
                                                    </p>
                                                </div>
                                            </div>
                                            <Link
                                                href={route('student.subjects.show', assignment.subject_id)}
                                                className="shrink-0 w-full sm:w-auto text-center px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors text-sm"
                                            >
                                                Kerjakan Sekarang
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </StudentLayout>
    );
}
