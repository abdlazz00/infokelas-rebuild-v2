import React, { useState } from 'react';
import StudentLayout from '@/Layouts/StudentLayout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft, CalendarDays, BookOpen, Clock,
    MapPin, Building, ChevronRight
} from 'lucide-react';

export default function StudentClassroomDetail({ auth, classroom, subjects = [], schedules = [] }) {
    const [activeTab, setActiveTab] = useState('jadwal'); // Default ke Tab Jadwal

    // Helper: Konversi Angka ke Hari
    const daysMap = { 1: 'Senin', 2: 'Selasa', 3: 'Rabu', 4: 'Kamis', 5: 'Jumat', 6: 'Sabtu', 7: 'Minggu' };

    return (
        <StudentLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Ruang Kelas</h2>}
        >
            <Head title={`Kelas: ${classroom.name}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Header Kelas */}
                    <div className="mb-2">
                        <Link href={route('student.classrooms.index')} className="text-blue-600 hover:text-blue-800 flex items-center gap-2 mb-4 w-fit transition-colors font-medium bg-blue-50 px-3 py-1.5 rounded-lg">
                            <ArrowLeft size={16} />
                            <span>Kembali ke Kelas Saya</span>
                        </Link>

                        <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:justify-between md:items-center gap-6 relative overflow-hidden">
                            {/* Dekorasi Background */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl -z-10 opacity-70 transform translate-x-1/2 -translate-y-1/2"></div>

                            <div className="flex gap-5 items-center">
                                <div className="hidden md:flex w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl items-center justify-center font-bold text-3xl shadow-lg shadow-blue-200">
                                    {classroom.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h1 className="text-2xl font-bold text-gray-900">{classroom.name}</h1>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-md font-mono border border-blue-200">
                                            {classroom.code}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 max-w-2xl">{classroom.description || 'Selamat datang di kelas ini.'}</p>

                                    <div className="flex items-center gap-2 mt-3 text-sm font-medium text-gray-500 bg-gray-50 w-fit px-3 py-1.5 rounded-lg border border-gray-100">
                                        <Building size={16} className="text-blue-500" />
                                        Diselenggarakan oleh: <span className="text-gray-900">{classroom.tenant?.name || 'Instansi'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                        <div className="flex border-b border-gray-100 overflow-x-auto bg-gray-50/50 p-2 gap-2">
                            <button
                                onClick={() => setActiveTab('jadwal')}
                                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl whitespace-nowrap transition-all ${activeTab === 'jadwal' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'}`}
                            >
                                <CalendarDays size={18} /> Jadwal Pelajaran
                            </button>
                            <button
                                onClick={() => setActiveTab('materi')}
                                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl whitespace-nowrap transition-all ${activeTab === 'materi' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'}`}
                            >
                                <BookOpen size={18} /> Mata Pelajaran
                            </button>
                        </div>

                        {/* TAB KONTEN: JADWAL */}
                        {activeTab === 'jadwal' && (
                            <div className="p-6 md:p-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Jadwal Mingguan Saya</h2>

                                {schedules.length === 0 ? (
                                    <div className="text-center py-16 bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl">
                                        <CalendarDays size={56} className="mx-auto text-gray-300 mb-4" />
                                        <h3 className="text-lg font-bold text-gray-800 mb-1">Belum Ada Jadwal</h3>
                                        <p className="text-gray-500">Guru belum mengatur jadwal pelajaran untuk kelas ini.</p>
                                    </div>
                                ) : (
                                    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                                        <table className="w-full text-left text-sm text-gray-600">
                                            <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                                            <tr>
                                                <th className="px-6 py-4 font-bold">Hari</th>
                                                <th className="px-6 py-4 font-bold">Waktu</th>
                                                <th className="px-6 py-4 font-bold">Mata Pelajaran</th>
                                                <th className="px-6 py-4 font-bold text-right">Ruangan</th>
                                            </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 bg-white">
                                            {schedules.map(schedule => (
                                                <tr key={schedule.id} className="hover:bg-blue-50/30 transition-colors">
                                                    <td className="px-6 py-4 font-bold text-gray-900">{daysMap[schedule.day_of_week]}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2 text-blue-700 bg-blue-50 w-fit px-3 py-1.5 rounded-lg font-mono font-bold border border-blue-100">
                                                            <Clock size={14}/> {schedule.start_time.substring(0,5)} - {schedule.end_time.substring(0,5)}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-bold text-gray-900 text-base">{schedule.subject?.name}</p>
                                                        <p className="text-sm text-gray-500 mt-0.5">{schedule.subject?.lecturer || 'Pengajar belum diatur'}</p>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="inline-flex items-center gap-1.5 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 font-medium">
                                                            <MapPin size={14} className="text-gray-400"/>
                                                            {schedule.room || 'Tidak ada'}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB KONTEN: MATA PELAJARAN */}
                        {activeTab === 'materi' && (
                            <div className="p-6 md:p-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Daftar Mata Pelajaran</h2>

                                {subjects.length === 0 ? (
                                    <div className="text-center py-16 bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl">
                                        <BookOpen size={56} className="mx-auto text-gray-300 mb-4" />
                                        <h3 className="text-lg font-bold text-gray-800 mb-1">Materi Kosong</h3>
                                        <p className="text-gray-500">Belum ada mata pelajaran atau modul yang dibuka.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {subjects.map((subject) => (
                                            <div key={subject.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all group flex flex-col">
                                                <div className="p-6 flex-1">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl mb-2">
                                                            <BookOpen size={24} />
                                                        </div>
                                                        {subject.code && (
                                                            <span className="text-xs font-bold font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                                                {subject.code}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <h3 className="font-bold text-lg text-gray-900 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                                                        {subject.name}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 mt-2 line-clamp-1">
                                                        Pengajar: <span className="font-medium text-gray-700">{subject.lecturer || '-'}</span>
                                                    </p>
                                                </div>

                                                <div className="p-4 bg-gray-50 border-t border-gray-100 mt-auto">
                                                    {/* TOMBOL INI NANTI AKAN KITA AKTIFKAN KE DETAIL SUBJECT SISWA */}
                                                    <Link
                                                        href={route('student.subjects.show', subject.id)}
                                                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 text-blue-600 font-bold rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-colors"
                                                    >
                                                        Mulai Belajar <ChevronRight size={18} />
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </StudentLayout>
    );
}
