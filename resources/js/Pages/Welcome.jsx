import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950 font-sans selection:bg-orange-500 selection:text-white">
            <Head title="VacezMart - Modern Logistics" />
            
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[120px] rounded-full animate-float"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-900/10 blur-[150px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto animate-in">
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-tr from-orange-600 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-orange-600/20">
                        <span className="text-white font-black text-xl">V</span>
                    </div>
                    <span className="text-2xl font-black tracking-tight text-white uppercase">Vacez<span className="text-orange-500">Mart</span></span>
                </div>
                
                <div className="flex items-center space-x-6">
                    {auth.user ? (
                        <Link href={route('dashboard')} className="vacez-button-primary">Ke Dashboard</Link>
                    ) : (
                        <>
                            <Link href={route('login')} className="text-gray-300 hover:text-orange-400 font-medium transition-colors">Login Admin</Link>
                            <Link href={route('login')} className="vacez-button-primary">Masuk Sistem</Link>
                        </>
                    )}
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="animate-slide-up">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-500/20 mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                            </span>
                            <span className="text-orange-400 text-xs font-bold uppercase tracking-wider">v2.0 New Logistics System</span>
                        </div>
                        
                        <h1 className="text-6xl lg:text-8xl font-black text-white leading-tight mb-8">
                            Kelola Stok <br /> 
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-300">Lebih Cerdas & Cepat.</span>
                        </h1>
                        
                        <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
                            VacezMart menghubungkan Gudang Pusat dengan seluruh cabang Jakarta, Bandung, dan Tangerang secara real-time. Antarmuka modern untuk performa maksimal.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link href={route('login')} className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-bold shadow-2xl shadow-orange-600/30 transition-all active:scale-95">
                                Mulai Sekarang
                            </Link>
                            <div className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-2xl font-bold transition-all">
                                Lihat Demo Video
                            </div>
                        </div>
                    </div>

                    <div className="relative animate-in" style={{ animationDelay: '0.3s' }}>
                        <div className="vacez-card bg-orange-600/5 border-orange-500/10 relative z-10 p-2 overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent pointer-events-none"></div>
                            <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-white/5">
                                <div className="h-10 bg-slate-800 border-b border-white/5 flex items-center px-4 space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                                </div>
                                <div className="p-8 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="h-6 w-32 bg-slate-700 rounded-md animate-pulse"></div>
                                        <div className="h-6 w-20 bg-orange-600/40 rounded-md animate-pulse"></div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-4 w-full bg-slate-800 rounded-md"></div>
                                        <div className="h-4 w-3/4 bg-slate-800 rounded-md"></div>
                                        <div className="h-4 w-5/6 bg-slate-800 rounded-md"></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 pt-4">
                                        <div className="h-20 bg-orange-600/10 rounded-xl border border-orange-500/20"></div>
                                        <div className="h-20 bg-slate-800 rounded-xl"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Branch Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-32 animate-slide-up" style={{ animationDelay: '0.5s' }}>
                    <div className="vacez-card bg-orange-600/5 hover:bg-orange-600/10 border-orange-500/10">
                        <div className="text-3xl mb-4">📍</div>
                        <h3 className="text-xl font-bold text-white mb-2">Jakarta Hub</h3>
                        <p className="text-gray-400 text-sm">Distribusi utama wilayah Jabodetabek dengan sistem otomasi penuh.</p>
                    </div>
                    <div className="vacez-card bg-orange-600/5 hover:bg-orange-600/10 border-orange-500/10">
                        <div className="text-3xl mb-4">📍</div>
                        <h3 className="text-xl font-bold text-white mb-2">Bandung Center</h3>
                        <p className="text-gray-400 text-sm">Pusat logistik Jawa Barat yang terintegrasi dengan kargo real-time.</p>
                    </div>
                    <div className="vacez-card bg-orange-600/5 hover:bg-orange-600/10 border-orange-500/10">
                        <div className="text-3xl mb-4">📍</div>
                        <h3 className="text-xl font-bold text-white mb-2">Tangerang Port</h3>
                        <p className="text-gray-400 text-sm">Gateway ekspedisi strategis untuk pengiriman stok antar cabang.</p>
                    </div>
                </div>

                <div className="mt-20 text-center text-gray-500 text-sm italic">
                    Keamanan tingkat tinggi & enkripsi data untuk setiap transaksi.
                </div>
            </main>
        </div>
    );
}
