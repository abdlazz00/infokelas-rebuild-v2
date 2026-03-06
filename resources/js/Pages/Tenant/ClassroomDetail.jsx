import React, { useState } from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Users, CalendarDays, MessageCircle } from 'lucide-react';
import SubjectList from './ClassroomPartials/SubjectList';
import ScheduleList from './ClassroomPartials/ScheduleList';
import StudentList from './ClassroomPartials/StudentList';
import WaGroupList from './ClassroomPartials/WaGroupList';

export default function ClassroomDetail({ classroom, subjects, schedules = [], students = [], waGroups = [] }) {
    const [activeTab, setActiveTab] = useState('materi');

    return (
        <TenantLayout>
            <Head title={`Kelas: ${classroom.name}`} />
            <div className="mb-6">
                <Link href={route('tenant.classrooms.index')} className="text-gray-500 hover:text-blue-600 flex items-center gap-2 mb-4 w-fit transition-colors"><ArrowLeft size={16} /><span className="text-sm font-medium">Kembali ke Daftar Kelas</span></Link>
                <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div><h1 className="text-2xl font-bold text-gray-900">{classroom.name}</h1><p className="text-gray-500 mt-1">{classroom.description || 'Tidak ada deskripsi'}</p></div>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 text-center shrink-0"><p className="text-xs text-blue-600 font-semibold uppercase mb-1">Kode Kelas</p><p className="text-xl font-mono font-bold text-gray-900 tracking-wider">{classroom.code}</p></div>
                </div>
            </div>


            <div className="bg-white border rounded-xl shadow-sm overflow-hidden mb-6">
                <div className="flex border-b overflow-x-auto bg-gray-50/50 rounded-t-xl">
                    <button onClick={() => setActiveTab('materi')} className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${activeTab === 'materi' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}><BookOpen size={18} /> Mata Kuliah</button>
                    <button onClick={() => setActiveTab('jadwal')} className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${activeTab === 'jadwal' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}><CalendarDays size={18} /> Jadwal Kelas</button>
                    <button onClick={() => setActiveTab('anggota')} className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${activeTab === 'anggota' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}><Users size={18} /> Anggota Kelas</button>
                    <button onClick={() => setActiveTab('wagroup')} className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${activeTab === 'wagroup' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}><MessageCircle size={18} /> Grup WA</button>
                </div>
                <div className="min-h-[400px]">
                    {activeTab === 'materi' && <SubjectList classroom={classroom} subjects={subjects} />}
                    {activeTab === 'jadwal' && <ScheduleList classroom={classroom} subjects={subjects} schedules={schedules} />}
                    {activeTab === 'anggota' && <StudentList classroom={classroom} students={students} />}
                    {activeTab === 'wagroup' && <WaGroupList classroom={classroom} waGroups={waGroups} />}
                </div>
            </div>
        </TenantLayout>
    );
}
