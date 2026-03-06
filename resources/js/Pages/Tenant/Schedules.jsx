import React, { useState } from 'react';
import TenantLayout from '@/Layouts/TenantLayout';
import { Head } from '@inertiajs/react';
import { Search, Filter } from 'lucide-react';

// Import Komponen Partials
import ScheduleFilterModal from './SchedulePartials/ScheduleFilterModal';
import ScheduleTable from './SchedulePartials/ScheduleTable';

export default function Schedules({ schedules = [] }) {
    // 1. Definisikan Data Master untuk Filter
    const daysMap = [
        { id: 1, name: 'Senin' }, { id: 2, name: 'Selasa' }, { id: 3, name: 'Rabu' },
        { id: 4, name: 'Kamis' }, { id: 5, name: 'Jumat' }, { id: 6, name: 'Sabtu' }, { id: 7, name: 'Minggu' }
    ];

    // Ekstrak data unik dari keseluruhan jadwal
    const uniqueClasses = Array.from(new Set(schedules.map(s => s.classroom?.name))).filter(Boolean).sort();
    const uniqueLecturers = Array.from(new Set(schedules.map(s => s.subject?.lecturer))).filter(Boolean).sort();

    // 2. State untuk Filter & Pencarian
    const [searchQuery, setSearchQuery] = useState('');
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    // State Filter Aktif
    const [filters, setFilters] = useState({
        classes: [],
        days: [],
        lecturers: []
    });

    // 3. Logika Filtering Data
    const filteredSchedules = schedules.filter(schedule => {
        // Filter Search (Kata Kunci)
        const matchSearch =
            (schedule.subject?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (schedule.room || '').toLowerCase().includes(searchQuery.toLowerCase());

        // Filter Multi Checkbox
        const matchClass = filters.classes.length === 0 || filters.classes.includes(schedule.classroom?.name);
        const matchDay = filters.days.length === 0 || filters.days.includes(schedule.day_of_week);
        const matchLecturer = filters.lecturers.length === 0 || filters.lecturers.includes(schedule.subject?.lecturer);

        // Harus memenuhi semua kriteria (AND)
        return matchSearch && matchClass && matchDay && matchLecturer;
    });

    // Hitung berapa banyak filter yang sedang aktif
    const activeFilterCount = filters.classes.length + filters.days.length + filters.lecturers.length;

    return (
        <TenantLayout>
            <Head title="Semua Jadwal Kelas" />

            <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Semua Jadwal Kelas</h1>
                    <p className="text-gray-500 mt-1">Lihat dan pantau seluruh jadwal mata pelajaran dari berbagai kelas.</p>
                </div>
            </div>

            {/* Baris Pencarian & Tombol Filter */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center">
                {/* Search Bar */}
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari mata pelajaran atau ruangan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border-gray-300 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-all"
                    />
                </div>

                {/* Tombol Buka Modal Filter */}
                <button
                    onClick={() => setIsFilterModalOpen(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-bold shadow-sm transition-all"
                >
                    <Filter size={18} />
                    <span>Filter Jadwal</span>
                    {activeFilterCount > 0 && (
                        <span className="bg-blue-600 text-white text-xs font-black px-2 py-0.5 rounded-full ml-1">
                            {activeFilterCount}
                        </span>
                    )}
                </button>
            </div>

            {/* Tabel Data (Sekarang Full Width) */}
            <div className="w-full">
                <ScheduleTable
                    schedules={filteredSchedules}
                    daysMap={daysMap}
                />
            </div>

            {/* Modal Filter */}
            <ScheduleFilterModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                activeFilters={filters}
                onApply={(newFilters) => {
                    setFilters(newFilters);
                    setIsFilterModalOpen(false);
                }}
                uniqueClasses={uniqueClasses}
                uniqueLecturers={uniqueLecturers}
                daysMap={daysMap}
            />

        </TenantLayout>
    );
}
