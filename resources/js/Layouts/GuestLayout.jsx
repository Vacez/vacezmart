import { Link } from '@inertiajs/react';

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-slate-950 relative overflow-hidden font-sans selection:bg-orange-500 selection:text-white">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-orange-600/10 blur-[120px] rounded-full animate-float"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[100px] rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
            </div>

            <div className="relative z-10 w-full px-4 flex flex-col items-center">
                <div className="mb-8 animate-in">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-16 h-16 bg-gradient-to-tr from-orange-700 to-orange-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-orange-600/30 group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-black text-3xl italic">V</span>
                        </div>
                    </Link>
                </div>

                <div className="w-full sm:max-w-md bg-slate-900/40 backdrop-blur-2xl border border-orange-500/10 shadow-2xl rounded-3xl overflow-hidden animate-slide-up">
                    <div className="h-2 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600"></div>
                    <div className="px-8 py-10">
                        {children}
                    </div>
                </div>

                <div className="mt-8 animate-in" style={{ animationDelay: '0.4s' }}>
                    <Link 
                        href="/" 
                        className="text-gray-500 hover:text-orange-500 font-black uppercase text-xs tracking-[0.3em] flex items-center space-x-2 transition-colors group"
                    >
                        <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
