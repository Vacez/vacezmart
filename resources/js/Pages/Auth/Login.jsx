import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Login Internal System" />

            <div className="mb-8">
                <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">
                    Log In <span className="text-orange-500">Sistem</span>
                </h1>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-2">Otorisasi Inventaris VacezMart</p>
            </div>

            {status && <div className="mb-6 font-bold text-sm text-green-500 bg-green-500/10 p-4 rounded-xl border border-green-500/20">{status}</div>}

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-2">Alamat Email Kerja</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="w-full bg-slate-800/50 border-white/5 rounded-2xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold h-14 px-6 transition-all"
                        autoComplete="username"
                        required
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Password Sistem</label>
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-[10px] font-black text-orange-600 hover:text-orange-400 uppercase tracking-wider transition-colors"
                            >
                                Lupa?
                            </Link>
                        )}
                    </div>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="w-full bg-slate-800/50 border-white/5 rounded-2xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold h-14 px-6 transition-all"
                        autoComplete="current-password"
                        required
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center group cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            className="bg-slate-800 border-white/10 text-orange-600 focus:ring-orange-500 rounded-md transition-all"
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="ms-3 text-xs font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-300 transition-colors">Ingat Perangkat</span>
                    </label>
                </div>

                <div className="pt-2">
                    <button 
                        type="submit" 
                        disabled={processing}
                        className="w-full py-5 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-orange-600/40 active:scale-95 transition-all text-sm disabled:opacity-50"
                    >
                        Masuk Sekarang
                    </button>
                    <div className="mt-6 text-center">
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Akses terbatas hanya untuk staf gudang & cabang</p>
                    </div>
                </div>
            </form>
        </GuestLayout>
    );
}
