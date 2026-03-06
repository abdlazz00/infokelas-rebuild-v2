import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Home, Menu, LogOut, X } from 'lucide-react';
import { useState } from 'react';

export default function StudentLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Fungsi untuk mengecek route aktif
    const isActive = (path) => window.location.pathname.startsWith(path);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r min-h-screen z-20">
                <div className="p-5 border-b flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        IK
                    </div>
                    <div>
                        <span className="text-xl font-extrabold text-gray-900 tracking-tight">InfoKelas</span>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Portal Siswa</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link
                        href="/student/dashboard"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/student/dashboard') ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <Home size={20} />
                        <span>Beranda</span>
                    </Link>
                    <Link
                        href="/student/classrooms"
                        className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-colors ${isActive('/student/classrooms') ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <BookOpen size={20} />
                        <span>Kelas Saya</span>
                    </Link>
                </nav>

                <div className="p-5 border-t bg-gray-50/50">
                    <div className="flex items-center space-x-3 mb-5">
                        <div className="w-10 h-10 rounded-full bg-emerald-200 text-emerald-700 flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm shrink-0">
                            {auth.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-gray-900 truncate">{auth.user.name}</p>
                            <p className="text-xs font-medium text-gray-500 capitalize truncate">{auth.user.email}</p>
                        </div>
                    </div>
                    <Link href={route('logout')} method="post" as="button" className="flex items-center space-x-3 text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg w-full transition-colors font-medium">
                        <LogOut size={18} />
                        <span>Keluar Akun</span>
                    </Link>
                </div>
            </aside>

            {/* Sidebar Overlay (Mobile) */}
            {isSidebarOpen && (
                <div className="md:hidden fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm transition-opacity" onClick={() => setIsSidebarOpen(false)}>
                    <aside className="w-64 bg-white h-full flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className="p-4 border-b flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">IK</div>
                                <span className="text-lg font-bold text-gray-900">InfoKelas</span>
                            </div>
                            <button onClick={() => setIsSidebarOpen(false)} className="p-1 text-gray-500 bg-gray-100 rounded-md"><X size={20}/></button>
                        </div>
                        <nav className="flex-1 p-4 space-y-2">
                            <Link href="/student/dashboard" className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 font-medium" onClick={() => setIsSidebarOpen(false)}>
                                <Home size={20} /><span>Beranda</span>
                            </Link>
                            <Link href="/student/classrooms" className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 font-medium" onClick={() => setIsSidebarOpen(false)}>
                                <BookOpen size={20} /><span>Kelas Saya</span>
                            </Link>
                        </nav>
                        <div className="p-4 border-t">
                            <Link href={route('logout')} method="post" as="button" className="flex items-center space-x-3 text-red-600 font-medium w-full p-2">
                                <LogOut size={20} /><span>Keluar</span>
                            </Link>
                        </div>
                    </aside>
                </div>
            )}

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden bg-white border-b px-4 py-3 flex justify-between items-center sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">IK</div>
                        <span className="text-lg font-bold text-gray-900">Portal Siswa</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-600 p-1 bg-gray-100 rounded-md">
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
