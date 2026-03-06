import React, { useState, useEffect } from 'react';
import { X, CalendarDays, BookOpen, Users, Filter } from 'lucide-react';

export default function ScheduleFilterModal({
                                                isOpen, onClose, activeFilters, onApply,
                                                uniqueClasses, uniqueLecturers, daysMap
                                            }) {
    // State lokal untuk menampung filter sementara di dalam modal
    const [localFilters, setLocalFilters] = useState({ classes: [], days: [], lecturers: [] });

    // Sinkronkan state lokal dengan filter yang sedang aktif saat modal dibuka
    useEffect(() => {
        if (isOpen) {
            setLocalFilters(activeFilters);
        }
    }, [isOpen, activeFilters]);

    if (!isOpen) return null;

    const handleCheckboxChange = (category, value) => {
        setLocalFilters(prev => {
            const currentValues = prev[category];
            if (currentValues.includes(value)) {
                return { ...prev, [category]: currentValues.filter(v => v !== value) };
            } else {
                return { ...prev, [category]: [...currentValues, value] };
            }
        });
    };

    const handleReset = () => {
        setLocalFilters({ classes: [], days: [], lecturers: [] });
    };

    const handleApply = () => {
        onApply(localFilters);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden animate-zoom-in flex flex-col max-h-[90vh]">

                {/* Header Modal */}
                <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50 shrink-0">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Filter size={20} className="text-blue-600" /> Filter Jadwal Kelas
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Body Modal (3 Kolom untuk Hari, Kelas, Pengajar) */}
                <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Filter Hari */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">
                            <CalendarDays size={16} className="text-gray-500" /> Pilih Hari
                        </label>
                        <div className="space-y-3">
                            {daysMap.map(day => (
                                <label key={day.id} className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={localFilters.days.includes(day.id)}
                                        onChange={() => handleCheckboxChange('days', day.id)}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-black transition-colors">{day.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Filter Kelas */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">
                            <BookOpen size={16} className="text-gray-500" /> Pilih Kelas
                        </label>
                        <div className="space-y-3">
                            {uniqueClasses.map((className, idx) => (
                                <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={localFilters.classes.includes(className)}
                                        onChange={() => handleCheckboxChange('classes', className)}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-black transition-colors">{className}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Filter Pengajar */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3 border-b border-gray-100 pb-2">
                            <Users size={16} className="text-gray-500" /> Pilih Pengajar
                        </label>
                        <div className="space-y-3">
                            {uniqueLecturers.map((lecturer, idx) => (
                                <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={localFilters.lecturers.includes(lecturer)}
                                        onChange={() => handleCheckboxChange('lecturers', lecturer)}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-black transition-colors">{lecturer}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Modal (Aksi) */}
                <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center shrink-0">
                    <button onClick={handleReset} className="px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                        Reset Filter
                    </button>
                    <div className="flex gap-2">
                        <button onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 rounded-xl transition-colors">
                            Batal
                        </button>
                        <button onClick={handleApply} className="px-6 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-colors">
                            Terapkan Filter
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
