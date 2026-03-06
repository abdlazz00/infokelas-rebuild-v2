import React from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft, Download, CheckCircle2,
    XCircle, Clock, FileText
} from 'lucide-react';

export default function AssignmentSubmissions({ assignment, subject, classroom, students, submissions }) {

    // Gabungkan data Siswa dengan data Pengumpulan Tugas mereka
    const studentSubmissions = students.map(student => {
        const submission = submissions.find(sub => sub.student_id === student.id);
        return {
            ...student,
            isSubmitted: !!submission,
            submissionData: submission || null
        };
    });

    // Helper: Format Tanggal
    const formatDate = (dateString) => {
        if (!dateString) return '-';
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    };

    // Statistik Cepat
    const totalStudents = students.length;
    const totalSubmitted = submissions.length;
    const totalPending = totalStudents - totalSubmitted;

    return (
        <TenantLayout>
            <Head title={`Pengumpulan: ${assignment.title}`} />

            <div className="mb-6">
                <Link href={route('tenant.subjects.show', subject.id)} className="text-gray-500 hover:text-indigo-600 flex items-center gap-2 mb-4 w-fit transition-colors font-medium">
                    <ArrowLeft size={16} />
                    <span>Kembali ke Materi: {subject.name}</span>
                </Link>

                <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:justify-between md:items-start gap-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full blur-3xl -z-10 opacity-70 transform translate-x-1/2 -translate-y-1/2"></div>

                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full border border-indigo-200 uppercase tracking-wider">
                                {classroom.name}
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">{assignment.title}</h1>
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-50 w-fit px-3 py-1.5 rounded-lg border border-gray-100">
                            <Clock size={16} className="text-orange-500" />
                            Tenggat Waktu: {formatDate(assignment.deadline)}
                        </div>
                    </div>

                    {/* Kartu Statistik Cepat */}
                    <div className="flex gap-4 shrink-0">
                        <div className="bg-green-50 border border-green-100 p-4 rounded-xl text-center min-w-[100px]">
                            <p className="text-3xl font-black text-green-600">{totalSubmitted}</p>
                            <p className="text-xs font-bold text-green-800 mt-1 uppercase">Terkumpul</p>
                        </div>
                        <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center min-w-[100px]">
                            <p className="text-3xl font-black text-red-600">{totalPending}</p>
                            <p className="text-xs font-bold text-red-800 mt-1 uppercase">Belum</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* TABEL PENGUMPULAN SISWA */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <FileText size={20} className="text-indigo-600" /> Status Pengumpulan Siswa
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Nama Siswa</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                            <th className="px-6 py-4 font-bold">Waktu Pengumpulan</th>
                            <th className="px-6 py-4 font-bold text-center">File Jawaban</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                        {studentSubmissions.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                                    <p className="font-medium text-base">Belum ada siswa yang tergabung di kelas ini.</p>
                                </td>
                            </tr>
                        ) : (
                            studentSubmissions.map((student) => (
                                <tr key={student.id} className="hover:bg-indigo-50/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700 flex items-center justify-center font-bold border border-indigo-200 shrink-0">
                                                {student.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{student.name}</p>
                                                <p className="text-xs text-gray-500">{student.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {student.isSubmitted ? (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                                                    <CheckCircle2 size={14} /> Sudah Kumpul
                                                </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200">
                                                    <XCircle size={14} /> Belum Kumpul
                                                </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-700">
                                        {student.isSubmitted
                                            ? formatDate(student.submissionData.submitted_at)
                                            : <span className="text-gray-400">-</span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {student.isSubmitted ? (
                                            <a
                                                href={`/storage/${student.submissionData.file_url}`}
                                                download
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold rounded-lg transition-colors"
                                            >
                                                <Download size={14} /> Unduh File
                                            </a>
                                        ) : (
                                            <span className="text-gray-400 text-xs font-medium italic">Tidak ada file</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </TenantLayout>
    );
}
