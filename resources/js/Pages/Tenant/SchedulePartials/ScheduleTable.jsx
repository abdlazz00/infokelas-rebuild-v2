import React from 'react';
import { CalendarDays, Clock, MapPin, BookOpen, Users } from 'lucide-react';

export default function ScheduleTable({ schedules, daysMap }) {

    // Helper untuk mendapatkan nama hari dari ID
    const getDayName = (dayId) => {
        const day = daysMap.find(d => d.id === dayId);
        return day ? day.name : '-';
    };

    return (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex-1">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <h2 className="font-bold text-gray-800">Menampilkan {schedules.length} Jadwal</h2>
            </div>

            {schedules.length === 0 ? (
                <div className="text-center py-20 px-4 text-gray-500">
                    <CalendarDays size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Jadwal Tidak Ditemukan</h3>
                    <p className="text-sm">Tidak ada jadwal yang sesuai dengan filter pencarian Anda.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold">Hari & Waktu</th>
                            <th className="px-6 py-4 font-bold">Kelas</th>
                            <th className="px-6 py-4 font-bold">Mata Pelajaran</th>
                            <th className="px-6 py-4 font-bold">Pengajar</th>
                            <th className="px-6 py-4 font-bold">Ruangan</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                        {schedules.map((schedule) => (
                            <tr key={schedule.id} className="hover:bg-blue-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900 mb-1">{getDayName(schedule.day_of_week)}</p>
                                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-blue-700 bg-blue-50 w-fit px-2 py-1 rounded border border-blue-100">
                                        <Clock size={12}/>
                                        {schedule.start_time.substring(0,5)} - {schedule.end_time.substring(0,5)}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                            {schedule.classroom?.name || '-'}
                                        </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <BookOpen size={16} className="text-gray-400 shrink-0" />
                                        <span className="font-bold text-gray-900">{schedule.subject?.name || '-'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    <div className="flex items-center gap-2">
                                        <Users size={16} className="text-gray-400 shrink-0" />
                                        {schedule.subject?.lecturer || <span className="italic text-gray-400">Belum diatur</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5 text-gray-700 bg-gray-50 px-2 py-1 rounded-lg w-fit border border-gray-200 text-xs font-medium">
                                        <MapPin size={14} className="text-gray-400"/>
                                        {schedule.room || '-'}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
