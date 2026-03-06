import React, { useState } from 'react';
import StudentLayout from '@/Layouts/StudentLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft, FileText, ClipboardList,
    Download, Link as LinkIcon, Clock, CheckCircle2, Upload, X
} from 'lucide-react';

export default function StudentSubjectDetail({ auth, subject, classroom, materials, assignments }) {
    const { flash } = usePage().props;
    const [activeTab, setActiveTab] = useState('assignments'); // Kita set default ke assignments untuk ngetes

    // ==========================================
    // STATE & FORM UNTUK KUMPUL TUGAS
    // ==========================================
    const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState(null);

    const { data: submitData, setData: setSubmitData, post: postSubmit, processing: processingSubmit, errors: errorsSubmit, reset: resetSubmit, clearErrors: clearErrorsSubmit } = useForm({
        file: null,
    });

    const openSubmitModal = (assignment) => {
        setSelectedAssignment(assignment);
        resetSubmit();
        clearErrorsSubmit();
        setIsSubmitModalOpen(true);
    };

    const closeSubmitModal = () => {
        setIsSubmitModalOpen(false);
        setSelectedAssignment(null);
        resetSubmit();
    };

    const handleSubmitAssignment = (e) => {
        e.preventDefault();
        postSubmit(route('student.assignments.submit', selectedAssignment.id), {
            forceFormData: true,
            onSuccess: () => closeSubmitModal(),
        });
    };

    // Helper: Format Tanggal
    const formatDate = (dateString) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    };

    return (
        <StudentLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Materi Pembelajaran</h2>}
        >
            <Head title={`${subject.name} - ${classroom.name}`} />

            <div className="py-12">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Flash Message */}
                    {flash?.success && (
                        <div className="p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl font-medium animate-fade-in">
                            {flash.success}
                        </div>
                    )}

                    {/* Header Navigasi */}
                    <Link href={route('student.classrooms.show', classroom.id)} className="text-blue-600 hover:text-blue-800 flex items-center gap-2 w-fit font-medium bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                        <ArrowLeft size={16} />
                        <span>Kembali ke Ruang Kelas</span>
                    </Link>

                    {/* Judul Mata Pelajaran */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-1 rounded-md font-mono border border-indigo-200">
                                {subject.code || 'NO-CODE'}
                            </span>
                            <span className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                {subject.sks > 0 ? `${subject.sks} SKS` : ''}
                                {subject.sks > 0 && subject.semester > 0 && ' • '}
                                {subject.semester > 0 ? `Semester ${subject.semester}` : ''}
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{subject.name}</h1>
                        <p className="text-gray-600">Pengajar: <span className="font-semibold text-gray-800">{subject.lecturer || 'Belum diatur'}</span></p>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                        <div className="flex border-b border-gray-100 overflow-x-auto bg-gray-50/50 p-2 gap-2">
                            <button
                                onClick={() => setActiveTab('materials')}
                                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl whitespace-nowrap transition-all ${activeTab === 'materials' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'}`}
                            >
                                <FileText size={18} /> Modul & Materi
                            </button>
                            <button
                                onClick={() => setActiveTab('assignments')}
                                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl whitespace-nowrap transition-all ${activeTab === 'assignments' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'}`}
                            >
                                <ClipboardList size={18} /> Tugas ({assignments.length})
                            </button>
                        </div>

                        <div className="p-6 md:p-8">
                            {/* TAB MATERI (Sama seperti sebelumnya) */}
                            {activeTab === 'materials' && (
                                <div className="space-y-6">
                                    {materials.length === 0 ? (
                                        <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                                            <FileText size={56} className="mx-auto text-gray-300 mb-4" />
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">Materi Kosong</h3>
                                            <p>Pengajar belum mengunggah materi untuk mata pelajaran ini.</p>
                                        </div>
                                    ) : (
                                        materials.map((material) => (
                                            <div key={material.id} className="border border-gray-100 rounded-2xl p-6 bg-white hover:shadow-md transition-shadow flex flex-col md:flex-row gap-5">
                                                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                                    {material.link_url ? <LinkIcon size={28} /> : <FileText size={28} />}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{material.title}</h3>
                                                    {material.description && (
                                                        <div className="bg-gray-50 p-4 rounded-xl text-gray-700 text-sm mb-4 whitespace-pre-wrap border border-gray-100">
                                                            {material.description}
                                                        </div>
                                                    )}

                                                    <div className="flex flex-wrap gap-3 mt-4">
                                                        {material.file_path && (
                                                            <a href={`/storage/${material.file_path}`} download className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm">
                                                                <Download size={16} /> Unduh Dokumen
                                                            </a>
                                                        )}
                                                        {material.link_url && (
                                                            <a href={material.link_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-bold rounded-lg transition-colors shadow-sm">
                                                                <LinkIcon size={16} /> Buka Tautan Eksternal
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            {/* TAB TUGAS (Sudah Terhubung dengan Submission) */}
                            {activeTab === 'assignments' && (
                                <div className="space-y-6">
                                    {assignments.length === 0 ? (
                                        <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                                            <CheckCircle2 size={56} className="mx-auto text-green-300 mb-4" />
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">Hore! Tidak Ada Tugas</h3>
                                            <p>Belum ada tugas yang diberikan untuk mata pelajaran ini.</p>
                                        </div>
                                    ) : (
                                        assignments.map((assignment) => {
                                            const isPastDeadline = new Date(assignment.deadline) < new Date();

                                            // Cek apakah siswa sudah mengumpulkan tugas ini
                                            const submission = assignment.submissions && assignment.submissions.length > 0
                                                ? assignment.submissions[0]
                                                : null;
                                            const isSubmitted = !!submission;

                                            return (
                                                <div key={assignment.id} className={`border rounded-2xl overflow-hidden hover:shadow-md transition-shadow bg-white ${isSubmitted ? 'border-green-200' : 'border-gray-200'}`}>
                                                    <div className={`px-6 py-3 border-b flex items-center justify-between ${isSubmitted ? 'bg-green-50 border-green-100 text-green-700' : (isPastDeadline ? 'bg-red-50 border-red-100 text-red-700' : 'bg-orange-50 border-orange-100 text-orange-700')}`}>
                                                        <div className="flex items-center gap-2">
                                                            {isSubmitted ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                                                            <span className="font-bold text-sm">
                                                                {isSubmitted ? 'Tugas Telah Dikumpulkan' : `Tenggat Waktu: ${formatDate(assignment.deadline)}`}
                                                                {(!isSubmitted && isPastDeadline) && ' (Terlambat)'}
                                                            </span>
                                                        </div>
                                                        {isSubmitted && (
                                                            <span className="text-xs font-bold bg-green-200 text-green-800 px-2.5 py-1 rounded-full">
                                                                Terkumpul
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="p-6 flex flex-col md:flex-row gap-5">
                                                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${isSubmitted ? 'bg-green-100 text-green-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                                            <ClipboardList size={28} />
                                                        </div>
                                                        <div className="flex-1">
                                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{assignment.title}</h3>
                                                            {assignment.description && (
                                                                <p className="text-gray-600 text-sm mb-4 whitespace-pre-wrap">
                                                                    {assignment.description}
                                                                </p>
                                                            )}

                                                            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                                                                {assignment.file_url && (
                                                                    <a href={`/storage/${assignment.file_url}`} download className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-lg transition-colors">
                                                                        <Download size={16} /> Unduh Soal/Lampiran
                                                                    </a>
                                                                )}

                                                                {/* LOGIKA TAMPILAN KUMPUL TUGAS */}
                                                                {assignment.require_submission ? (
                                                                    isSubmitted ? (
                                                                        <div className="ml-auto flex items-center gap-3">
                                                                            <a href={`/storage/${submission.file_url}`} download className="text-sm font-bold text-blue-600 hover:text-blue-800 underline">
                                                                                Lihat Jawaban Saya
                                                                            </a>
                                                                            <button onClick={() => openSubmitModal(assignment)} className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm">
                                                                                Update Jawaban
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <button onClick={() => openSubmitModal(assignment)} className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm ml-auto">
                                                                            <Upload size={16} /> Kumpulkan Jawaban
                                                                        </button>
                                                                    )
                                                                ) : (
                                                                    <div className="ml-auto inline-flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 border border-gray-200 text-sm font-bold rounded-lg">
                                                                        <CheckCircle2 size={16} className="text-green-500" /> Informasi Saja (Tidak Perlu Dikumpulkan)
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL KUMPUL TUGAS (SUBMISSION) */}
            {isSubmitModalOpen && selectedAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-zoom-in">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-indigo-50/50">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Upload size={20} className="text-indigo-600"/> Kumpulkan Tugas
                            </h3>
                            <button onClick={closeSubmitModal} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-200 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmitAssignment} className="p-6">
                            <div className="mb-6">
                                <h4 className="font-bold text-gray-900 mb-1">{selectedAssignment.title}</h4>
                                <p className="text-sm text-gray-500">Batas Waktu: {formatDate(selectedAssignment.deadline)}</p>
                            </div>

                            <div className="space-y-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">File Jawaban Anda <span className="text-red-500">*</span></label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-indigo-300 border-dashed rounded-xl hover:border-indigo-500 transition-colors bg-indigo-50/30">
                                    <div className="space-y-1 text-center">
                                        <Upload className="mx-auto h-12 w-12 text-indigo-400" />
                                        <div className="flex text-sm text-gray-600 justify-center mt-2">
                                            <label className="relative cursor-pointer bg-white rounded-md font-bold text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                                                <span className="px-2">Pilih File Jawaban</span>
                                                <input
                                                    type="file"
                                                    className="sr-only"
                                                    onChange={e => setSubmitData('file', e.target.files[0])}
                                                    required
                                                />
                                            </label>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">
                                            {submitData.file ? (
                                                <span className="text-indigo-700 font-bold bg-indigo-100 px-3 py-1 rounded-full inline-block mt-2">
                                                    {submitData.file.name}
                                                </span>
                                            ) : 'PDF, DOCX, ZIP, atau Gambar (Maks. 10MB)'}
                                        </p>
                                    </div>
                                </div>
                                {errorsSubmit.file && <p className="text-red-500 text-xs mt-1.5 font-medium">{errorsSubmit.file}</p>}
                            </div>

                            <div className="mt-8 flex justify-end gap-3 pt-5 border-t">
                                <button type="button" onClick={closeSubmitModal} className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl font-bold transition-all">
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processingSubmit || !submitData.file}
                                    className="px-6 py-2.5 text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold disabled:opacity-50 shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
                                >
                                    {processingSubmit ? 'Mengunggah...' : 'Kirim Jawaban'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </StudentLayout>
    );
}
