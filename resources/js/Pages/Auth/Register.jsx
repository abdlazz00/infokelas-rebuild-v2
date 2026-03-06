import { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'tenant', // Default role
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="name" value="Name" />
                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password_confirmation" value="Confirm Password" />
                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                {/* --- BLOK PILIHAN ROLE DIPINDAH KE BAWAH --- */}
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl">
                    <InputLabel value="Mendaftar Sebagai:" className="mb-3 font-bold text-gray-800" />
                    <div className="flex flex-col sm:flex-row gap-4">

                        {/* Radio Owners / Tenant */}
                        <label className={`flex-1 flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all duration-200 ${data.role === 'tenant' ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600' : 'bg-white shadow-sm border-gray-300 hover:border-indigo-300'}`}>
                            <input
                                type="radio"
                                name="role"
                                value="tenant"
                                checked={data.role === 'tenant'}
                                onChange={(e) => setData('role', e.target.value)}
                                className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 cursor-pointer"
                            />
                            <div>
                                <span className="block text-sm font-bold text-gray-900">Owners</span>
                                <span className="block text-xs text-gray-500">Manage Classroom</span>
                            </div>
                        </label>

                        {/* Radio Siswa / Student */}
                        <label className={`flex-1 flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all duration-200 ${data.role === 'student' ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600' : 'bg-white shadow-sm border-gray-300 hover:border-indigo-300'}`}>
                            <input
                                type="radio"
                                name="role"
                                value="student"
                                checked={data.role === 'student'}
                                onChange={(e) => setData('role', e.target.value)}
                                className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 cursor-pointer"
                            />
                            <div>
                                <span className="block text-sm font-bold text-gray-900">Siswa / Mahasiswa</span>
                                <span className="block text-xs text-gray-500">Bergabung ke kelas</span>
                            </div>
                        </label>
                    </div>
                    <InputError message={errors.role} className="mt-2" />
                </div>
                {/* --- AKHIR BLOK PILIHAN ROLE --- */}

                <div className="flex items-center justify-end mt-6">
                    <Link
                        href={route('login')}
                        className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Already registered?
                    </Link>

                    <PrimaryButton className="ms-4 px-6 py-2.5 bg-slate-900 uppercase font-bold tracking-widest" disabled={processing}>
                        Register
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
