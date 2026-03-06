import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { X, CheckCircle2 } from 'lucide-react';

export default function WaApproveModal({ isOpen, onClose, selectedGroup }) {
    const { data, setData, put, processing, reset } = useForm({
        jid: ''
    });

    // Reset form setiap kali modal dibuka
    useEffect(() => {
        if (isOpen) reset();
    }, [isOpen]);

    const handleApprove = (e) => {
        e.preventDefault();
        put(route('superadmin.wa-approvals.approve', selectedGroup.id), {
            onSuccess: () => onClose()
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-zoom-in">
                <div className="px-6 py-4 border-b flex justify-between items-center bg-emerald-50">
                    <h3 className="font-bold text-lg text-emerald-900 flex items-center gap-2">
                        <CheckCircle2 size={20} className="text-emerald-600"/>
                        Setujui Grup
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-white p-1 rounded-full"><X size={20} /></button>
                </div>

                <div className="p-6">
                    <div className="mb-4 p-3 bg-gray-50 border border-gray-100 rounded-lg">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Nama Grup</p>
                        <p className="text-sm font-bold text-gray-900">{selectedGroup?.name}</p>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">
                        Silakan join ke grup WA melalui link invite, lalu masukkan <span className="font-bold">JID grup</span> dari Fonnte di bawah ini.
                    </p>

                    <form onSubmit={handleApprove}>
                        <input
                            type="text"
                            value={data.jid}
                            onChange={e => setData('jid', e.target.value)}
                            className="w-full border-gray-300 rounded-xl mb-6 font-mono shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                            placeholder="120363xxxx@g.us"
                            required
                        />
                        <div className="flex gap-2 justify-end">
                            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-xl font-bold text-gray-600 hover:bg-gray-50">Batal</button>
                            <button type="submit" disabled={processing} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-md shadow-emerald-200">
                                {processing ? 'Menyimpan...' : 'Simpan JID & Setujui'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
