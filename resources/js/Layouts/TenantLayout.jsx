import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Calendar, Home, Menu, LogOut, CreditCard } from 'lucide-react';
import { useState } from 'react';

// Import Komponen Toast
import Toast from '@/Components/Toats.jsx';

export default function TenantLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Helper untuk mengecek apakah route saat ini sedang aktif (opsional agar menu menyala saat diklik)
    const { url } = usePage();
    const isActive = (path) => url.startsWith(path);

    return (
        <div className="min-h-screen bg-gray-50 flex relative">

            {/* Memanggil Toast Notification */}
            <Toast />

            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r min-h-screen shrink-0">
                <div className="p-4 border-b flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold shrink-0">
                        IK
                    </div>
                    <span className="text-xl font-bold text-gray-800">InfoKelas</span>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <Link
                        href="/tenant/dashboard"
                        className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors ${isActive('/tenant/dashboard') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <Home size={20} />
                        <span>Dashboard</span>
                    </Link>

                    <Link
                        href="/tenant/classrooms"
                        className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors ${isActive('/tenant/classrooms') || isActive('/tenant/subjects') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <BookOpen size={20} />
                        <span>Kelas & Materi</span>
                    </Link>

                    {/* Menggunakan rute dari controller ScheduleController */}
                    <Link
                        href={route('tenant.schedules.index')}
                        className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors ${isActive('/tenant/schedules') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <Calendar size={20} />
                        <span>Jadwal Kelas</span>
                    </Link>

                    <div className="my-4 border-t border-gray-100"></div>

                    {/* MENU BARU: LANGGANAN SAYA */}
                    <Link
                        href={route('tenant.subscription')}
                        className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors ${isActive('/tenant/my-subscription') ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <CreditCard size={20} />
                        <span>Langganan Saya</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 shrink-0 border border-blue-200">
                            {auth.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-gray-800 truncate">{auth.user.name}</p>
                            <p className="text-xs text-gray-500 capitalize truncate">{auth.user.role || 'Tenant'}</p>
                        </div>
                    </div>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold text-red-600 bg-white border border-red-200 hover:bg-red-50 hover:border-red-300 rounded-xl transition-colors"
                    >
                        <LogOut size={18} /> Logout
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Mobile Header */}
                <header className="md:hidden bg-white border-b p-4 flex justify-between items-center z-20">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold shrink-0">IK</div>
                        <span className="text-xl font-bold text-gray-800">InfoKelas</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                        <Menu size={24} />
                    </button>
                </header>

                {/* Mobile Dropdown Menu (Muncul jika tombol hamburger diklik) */}
                {isSidebarOpen && (
                    <div className="md:hidden absolute top-[73px] left-0 right-0 bg-white border-b shadow-lg z-30 animate-fade-in p-4 space-y-2">
                        <Link href="/tenant/dashboard" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50"><Home size={20} /><span>Dashboard</span></Link>
                        <Link href="/tenant/classrooms" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50"><BookOpen size={20} /><span>Kelas & Materi</span></Link>
                        <Link href={route('tenant.schedules.index')} className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50"><Calendar size={20} /><span>Jadwal Kelas</span></Link>
                        <Link href={route('tenant.subscription')} className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-50"><CreditCard size={20} /><span>Langganan Saya</span></Link>
                        <hr className="my-2"/>
                        <Link href={route('logout')} method="post" as="button" className="flex items-center space-x-3 w-full p-3 text-red-600 hover:bg-red-50 rounded-lg"><LogOut size={20} /><span>Logout</span></Link>
                    </div>
                )}

                {/* Body Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
