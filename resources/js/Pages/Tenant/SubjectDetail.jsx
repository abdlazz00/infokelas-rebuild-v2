import React, { useState } from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head, usePage } from '@inertiajs/react';
import { FileText, ClipboardList } from 'lucide-react';

// Import Komponen Partials yang baru saja kita buat
import SubjectHeader from './SubjectPartials/SubjectHeader.jsx';
import MaterialList from './SubjectPartials/MaterialList.jsx';
import AssignmentList from './SubjectPartials/AssignmentList.jsx';

export default function SubjectDetail({ subject, classroom, materials, assignments, waGroups = [] }) {
    const { flash } = usePage().props;
    const [activeTab, setActiveTab] = useState('materials');

    return (
        <TenantLayout>
            <Head title={`${subject.name} - ${classroom.name}`} />

            {/* 1. Komponen Header */}
            <SubjectHeader subject={subject} classroom={classroom} />

            {/* Notifikasi Sukses / Error global */}
            {flash?.success && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg animate-fade-in">
                    {flash.success}
                </div>
            )}
            {flash?.error && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg animate-fade-in">
                    {flash.error}
                </div>
            )}

            <div className="bg-white border rounded-xl shadow-sm overflow-hidden mb-6">

                {/* Navigasi Tabs */}
                <div className="flex border-b overflow-x-auto bg-gray-50/50">
                    <button
                        onClick={() => setActiveTab('materials')}
                        className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all ${activeTab === 'materials' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}
                    >
                        <FileText size={18} /> Materi Pelajaran
                    </button>
                    <button
                        onClick={() => setActiveTab('assignments')}
                        className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all ${activeTab === 'assignments' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}
                    >
                        <ClipboardList size={18} /> Tugas & Latihan
                    </button>
                </div>

                <div className="p-6">
                    {/* 2. Komponen Tab Materi */}
                    {activeTab === 'materials' && (
                        <MaterialList
                            subject={subject}
                            classroom={classroom}
                            materials={materials}
                            waGroups={waGroups}
                        />
                    )}

                    {/* 3. Komponen Tab Tugas */}
                    {activeTab === 'assignments' && (
                        <AssignmentList
                            subject={subject}
                            classroom={classroom}
                            assignments={assignments}
                            waGroups={waGroups}
                        />
                    )}
                </div>
            </div>

        </TenantLayout>
    );
}
