import React from 'react';
import { CheckCircle2, XCircle, Link as LinkIcon } from 'lucide-react';

export default function WaRequestTable({ requests, onApprove, onReject }) {
    return (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-700 border-b border-gray-200 uppercase">
                    <tr>
                        <th className="px-6 py-4 font-bold">Instansi & Kelas</th>
                        <th className="px-6 py-4 font-bold">Nama Grup</th>
                        <th className="px-6 py-4 font-bold">Link Invite</th>
                        <th className="px-6 py-4 font-bold">Status</th>
                        <th className="px-6 py-4 font-bold text-center">Aksi</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                    {requests.length === 0 ? (
                        <tr><td colSpan="5" className="text-center py-10 text-gray-500">Belum ada pengajuan integrasi WhatsApp.</td></tr>
                    ) : (
                        requests.map(req => (
                            <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900">{req.classroom?.tenant?.name || 'Unknown'}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Kelas: <span className="font-medium text-gray-700">{req.classroom?.name}</span></p>
                                </td>
                                <td className="px-6 py-4 font-bold text-gray-800">{req.name}</td>
                                <td className="px-6 py-4">
                                    <a href={req.invite_link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-200 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs">
                                        <LinkIcon size={14} /> Buka Link
                                    </a>
                                </td>
                                <td className="px-6 py-4">
                                    {req.status === 'pending' && <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">Pending</span>}
                                    {req.status === 'approved' && <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Aktif Terhubung</span>}
                                    {req.status === 'rejected' && <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">Ditolak</span>}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {req.status === 'pending' ? (
                                        <div className="flex justify-center gap-2">
                                            <button onClick={() => onApprove(req)} title="Setujui" className="p-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"><CheckCircle2 size={18} /></button>
                                            <button onClick={() => onReject(req)} title="Tolak" className="p-2 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"><XCircle size={18} /></button>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-gray-400 font-mono bg-gray-50 px-2 py-1 rounded border border-gray-100">
                                                {req.jid ? req.jid.substring(0, 10) + '...' : '-'}
                                            </span>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
