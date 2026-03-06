import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { CheckCircle2, XCircle, X } from 'lucide-react';

export default function Toast() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState('success');

    useEffect(() => {
        if (flash?.success) {
            setMessage(flash.success);
            setType('success');
            setVisible(true);
        } else if (flash?.error) {
            setMessage(flash.error);
            setType('error');
            setVisible(true);
        }

        // Auto close after 3 seconds
        const timer = setTimeout(() => {
            setVisible(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [flash]);

    if (!visible) return null;

    return (
        <div className="fixed top-5 right-5 z-[70] animate-slide-in-right">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border ${
                type === 'success' ? 'bg-white border-emerald-100 text-emerald-800' : 'bg-white border-red-100 text-red-800'
            }`}>
                {type === 'success' ? (
                    <div className="bg-emerald-100 p-1.5 rounded-full"><CheckCircle2 className="text-emerald-600" size={20} /></div>
                ) : (
                    <div className="bg-red-100 p-1.5 rounded-full"><XCircle className="text-red-600" size={20} /></div>
                )}

                <p className="font-bold text-sm pr-4">{message}</p>

                <button onClick={() => setVisible(false)} className="text-gray-400 hover:text-gray-600 ml-auto">
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}
