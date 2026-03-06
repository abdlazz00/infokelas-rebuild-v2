import React from 'react';
import { Infinity } from 'lucide-react';

export default function UsageProgressBar({ title, icon: Icon, used, limit, suffix = '' }) {
    const isUnlimited = limit === -1;

    // Hitung persentase untuk animasi bar (Maksimal 100%)
    const percentage = isUnlimited ? 0 : Math.min((used / limit) * 100, 100);

    // Tentukan warna berdasarkan sisa kuota
    let colorClass = 'bg-blue-600';
    if (!isUnlimited) {
        if (percentage >= 90) colorClass = 'bg-red-500';
        else if (percentage >= 75) colorClass = 'bg-amber-500';
    }

    return (
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2 text-gray-700 font-bold">
                    <Icon size={18} className="text-gray-400" />
                    {title}
                </div>
                <div className="text-sm font-bold text-gray-900">
                    {used} / {isUnlimited ? <Infinity size={16} className="inline text-blue-500 mb-0.5" /> : `${limit} ${suffix}`}
                </div>
            </div>

            {!isUnlimited ? (
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div className={`h-2.5 rounded-full transition-all duration-500 ${colorClass}`} style={{ width: `${percentage}%` }}></div>
                </div>
            ) : (
                <div className="w-full bg-blue-100 rounded-full h-2.5 overflow-hidden relative">
                    <div className="absolute inset-0 bg-blue-500/20 animate-pulse"></div>
                    <div className="h-2.5 rounded-full bg-blue-500 w-full"></div>
                </div>
            )}

            {!isUnlimited && percentage >= 90 && (
                <p className="text-xs text-red-500 font-bold mt-2">Peringatan: Kuota hampir habis!</p>
            )}
        </div>
    );
}
