import React from 'react';
import { Link } from '@inertiajs/react';
import { Eye, Edit, Trash2, LayoutGrid, List as ListIcon, Users } from 'lucide-react';

export default function ClassroomCard({ classroom, viewMode, onEdit, onDelete }) {

    // TAMPILAN GRID (KOTAK)
    if (viewMode === 'grid') {
        return (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 group flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 flex items-center justify-center font-black text-xl border border-blue-200 shadow-inner shrink-0">
                            {classroom.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{classroom.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="font-mono text-xs font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded border border-gray-200 tracking-wider">
                                    {classroom.code}
                                </span>
                                {classroom.is_active ? (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 uppercase tracking-wide">Aktif</span>
                                ) : (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 uppercase tracking-wide">Nonaktif</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <p className="text-sm text-gray-500 mb-6 flex-1 line-clamp-2">
                    {classroom.description || <span className="italic text-gray-400">Tidak ada deskripsi kelas.</span>}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                    <Link href={route('tenant.classrooms.show', classroom.id)} className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-white bg-blue-50 hover:bg-blue-600 px-4 py-2 rounded-xl transition-colors shadow-sm">
                        <Eye size={16} /> Kelola Kelas
                    </Link>
                    <div className="flex gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(classroom)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Kelas"><Edit size={16} /></button>
                        <button onClick={() => onDelete(classroom.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus Kelas"><Trash2 size={16} /></button>
                    </div>
                </div>
            </div>
        );
    }

    // TAMPILAN LIST (BARIS/TABEL)
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-200 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
            <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 flex items-center justify-center font-bold text-lg border border-blue-200 shrink-0">
                    {classroom.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{classroom.name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1">{classroom.description || 'Tidak ada deskripsi.'}</p>
                </div>
            </div>

            <div className="flex items-center gap-6 sm:w-auto w-full justify-between sm:justify-end">
                <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded border border-gray-200 tracking-wider">
                        {classroom.code}
                    </span>
                    {classroom.is_active ? (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Aktif</span>
                    ) : (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">Nonaktif</span>
                    )}
                </div>

                <div className="flex items-center gap-2 border-l border-gray-100 pl-4">
                    <Link href={route('tenant.classrooms.show', classroom.id)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors font-medium flex items-center gap-2 text-sm">
                        <Eye size={16} /> <span className="hidden md:inline">Detail</span>
                    </Link>
                    <button onClick={() => onEdit(classroom)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 rounded-lg transition-colors"><Edit size={16} /></button>
                    <button onClick={() => onDelete(classroom.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg transition-colors"><Trash2 size={16} /></button>
                </div>
            </div>
        </div>
    );
}
