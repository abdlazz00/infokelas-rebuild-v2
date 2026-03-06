import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { Users, MoreVertical, Eye, Trash2 } from 'lucide-react';

// 1. IMPORT KOMPONEN CONFIRM MODAL
import ConfirmModal from '@/Components/ConfirmModal';

export default function StudentList({ classroom, students }) {
    const [openDropdownId, setOpenDropdownId] = useState(null);

    // ==================================================
    // 2. STATE KHUSUS UNTUK CONFIRM MODAL
    // ==================================================
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        studentId: null,
        studentName: ''
    });

    const toggleDropdown = (studentId) => {
        if (openDropdownId === studentId) setOpenDropdownId(null);
        else setOpenDropdownId(studentId);
    };

    // 3. FUNGSI UNTUK MEMUNCULKAN MODAL (Bukan langsung kick)
    const triggerKick = (student) => {
        setConfirmDialog({
            isOpen: true,
            studentId: student.id,
            studentName: student.name
        });
        setOpenDropdownId(null); // Tutup dropdown menu
    };

    // 4. FUNGSI EKSEKUSI KICK
    const executeKick = () => {
        router.delete(route('tenant.classrooms.students.destroy', { classroom: classroom.id, student: confirmDialog.studentId }), {
            onSuccess: () => {
                setConfirmDialog({ isOpen: false, studentId: null, studentName: '' });
            }
        });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-800">Daftar Anggota Kelas</h2>
                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-bold border border-blue-100 shadow-sm">
                    Total: {students.length} Siswa
                </div>
            </div>

            {students.length === 0 ? (
                <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                    <Users size={56} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Belum Ada Siswa</h3>
                    <p>Bagikan kode kelas <span className="font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded font-bold tracking-wider">{classroom.code}</span> kepada siswa untuk bergabung.</p>
                </div>
            ) : (
                <div className="overflow-visible rounded-xl border border-gray-200 bg-white">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Nama Siswa</th>
                            <th className="px-6 py-4 font-bold">Email</th>
                            <th className="px-6 py-4 font-bold">Tanggal Bergabung</th>
                            <th className="px-6 py-4 font-bold text-center w-24">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center font-bold border border-blue-200 shrink-0">
                                            {student.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-bold text-gray-900">{student.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium">{student.email}</td>
                                <td className="px-6 py-4">
                                    {new Date(student.pivot.joined_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </td>
                                <td className="px-6 py-4 text-center relative">
                                    <button onClick={() => toggleDropdown(student.id)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none">
                                        <MoreVertical size={18} />
                                    </button>
                                    {openDropdownId === student.id && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setOpenDropdownId(null)}></div>
                                            <div className="absolute right-8 top-10 w-36 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden py-1 animate-fade-in text-left">
                                                <button onClick={() => { alert(`Fitur Detail untuk ${student.name} akan segera hadir.`); setOpenDropdownId(null); }} className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 font-medium">
                                                    <Eye size={16} className="text-blue-600" /> Detail
                                                </button>

                                                {/* 5. UBAH TOMBOL KICK MEMANGGIL triggerKick */}
                                                <button onClick={() => triggerKick(student)} className="w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium border-t border-gray-50">
                                                    <Trash2 size={16} /> Keluarkan
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            <ConfirmModal
                isOpen={confirmDialog.isOpen}
                onClose={() => setConfirmDialog({ isOpen: false, studentId: null, studentName: '' })}
                onConfirm={executeKick}
                title="Keluarkan Siswa?"
                message={`Apakah Anda yakin ingin mengeluarkan "${confirmDialog.studentName}" dari kelas ini? Siswa ini tidak akan bisa lagi mengakses materi dan tugas.`}
                confirmText="Ya, Keluarkan"
                type="danger"
            />
        </div>
    );
}
