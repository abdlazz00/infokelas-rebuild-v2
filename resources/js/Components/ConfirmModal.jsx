import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
                                         isOpen,
                                         onClose,
                                         onConfirm,
                                         title = "Konfirmasi Tindakan",
                                         message = "Apakah Anda yakin ingin melakukan tindakan ini?",
                                         confirmText = "Ya, Lanjutkan",
                                         cancelText = "Batal",
                                         type = "danger" // 'danger' | 'warning' | 'info'
                                     }) {
    if (!isOpen) return null;

    // Menentukan warna tombol berdasarkan tipe aksi
    const buttonColors = {
        danger: 'bg-red-600 hover:bg-red-700 shadow-red-200',
        warning: 'bg-amber-500 hover:bg-amber-600 shadow-amber-200',
        info: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
    };

    const iconColors = {
        danger: 'text-red-500 bg-red-50',
        warning: 'text-amber-500 bg-amber-50',
        info: 'text-blue-500 bg-blue-50',
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-zoom-in relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-full transition-colors">
                    <X size={18} />
                </button>

                <div className="p-6 pt-8 text-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${iconColors[type]}`}>
                        <AlertTriangle size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                    <p className="text-sm text-gray-500">{message}</p>
                </div>

                <div className="p-4 bg-gray-50 flex gap-3 border-t border-gray-100">
                    <button onClick={onClose} className="flex-1 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 rounded-xl font-bold transition-colors">
                        {cancelText}
                    </button>
                    <button onClick={onConfirm} className={`flex-1 py-2.5 text-white rounded-xl font-bold shadow-lg transition-all ${buttonColors[type]}`}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
