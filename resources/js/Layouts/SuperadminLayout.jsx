import { Link, usePage } from '@inertiajs/react';
import { Home, Users, Building, CreditCard, LogOut, Menu, X, ShieldAlert, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function SuperadminLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const isActive = (path) => window.location.pathname.startsWith(path);

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar (Desktop) - DARK THEME */}
            <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 min-h-screen z-20">
                <div className="p-5 border-b border-slate-800 flex items-center space-x-3 bg-slate-950">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        <ShieldAlert size={20} />
                    </div>
                    <div>
                        <span className="text-xl font-extrabold text-white tracking-tight">InfoKelas</span>
                        <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Superadmin OS</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link
                        href="/superadmin/dashboard"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/superadmin/dashboard') ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                    >
                        <Home size={20} /><span>SaaS Dashboard</span>
                    </Link>
                    <Link
                        href="/superadmin/tenants"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/superadmin/tenants') ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                    >
                        <Building size={20} /><span>Kelola Instansi (Tenant)</span>
                    </Link>
                    <Link
                        href="/superadmin/wa-approvals"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/superadmin/wa-approvals') ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                    >
                        <MessageCircle size={20} /><span>Persetujuan Grup WA</span>
                    </Link>
                    <Link
                        href="/superadmin/subscription-plans"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/superadmin/packages') ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                    >
                        <CreditCard size={20} /><span>Paket Langganan</span>
                    </Link>

                </nav>

                <div className="p-5 border-t border-slate-800 bg-slate-950">
                    <div className="flex items-center space-x-3 mb-5">
                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-lg border border-slate-700 text-white shrink-0">
                            {auth.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-white truncate">{auth.user.name}</p>
                            <p className="text-xs font-medium text-slate-400 capitalize truncate">System Admin</p>
                        </div>
                    </div>
                    <Link href={route('logout')} method="post" as="button" className="flex items-center space-x-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg w-full transition-colors font-medium">
                        <LogOut size={18} /><span>Keluar Sistem</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 flex justify-between items-center sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-2">
                        <ShieldAlert size={24} className="text-indigo-500" />
                        <span className="text-lg font-bold text-white">Superadmin OS</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-300 p-1 bg-slate-800 rounded-md">
                        <Menu size={24} />
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
