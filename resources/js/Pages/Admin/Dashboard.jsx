import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, totalProducts, totalBranches, pendingRequests, latestProducts, branchStockOverview }) {
    return (
        <AdminLayout
            user={auth.user}
            header="Executive Dashboard"
        >
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="vacez-card bg-slate-900 border-orange-500/10 group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-orange-600/20 transition-all"></div>
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <div className="text-orange-500 text-xs font-black uppercase tracking-[0.2em] mb-2">Total SKU</div>
                            <div className="text-5xl font-black text-white mb-2 tracking-tighter">{totalProducts}</div>
                            <p className="text-slate-500 text-[10px] font-black uppercase">Inventaris Gudang Pusat</p>
                        </div>
                        <div className="text-4xl">📦</div>
                    </div>
                </div>

                <div className="vacez-card bg-slate-900 border-orange-500/10 group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <div className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Network Nodes</div>
                            <div className="text-5xl font-black text-white mb-2 tracking-tighter">{totalBranches}</div>
                            <p className="text-slate-500 text-[10px] font-black uppercase">Cabang Aktif Regional</p>
                        </div>
                        <div className="text-4xl">📍</div>
                    </div>
                </div>

                <div className="vacez-card bg-slate-900 border-orange-600/20 group overflow-hidden relative ring-1 ring-orange-500/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-transparent pointer-events-none"></div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-orange-500 text-xs font-black uppercase tracking-[0.2em] mb-2 italic underline underline-offset-4">Critical Request</div>
                                <div className="text-5xl font-black text-white mb-2 tracking-tighter animate-pulse">{pendingRequests}</div>
                                <p className="text-slate-500 text-[10px] font-black uppercase">Antrian Persetujuan Stok</p>
                            </div>
                            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-orange-500/50">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 grid lg:grid-cols-2 gap-8">
                <div className="vacez-card bg-slate-900 border-orange-500/5">
                    <h3 className="text-xl font-black text-white mb-6 flex items-center uppercase italic">
                        <span className="w-1 h-6 bg-orange-500 rounded-full mr-3"></span>
                        Stok Gudang Terkini
                    </h3>
                    <div className="space-y-4">
                        {latestProducts.map(product => (
                            <div key={product.id} className="bg-slate-800/50 p-4 rounded-xl flex items-center justify-between border border-white/5 group hover:border-orange-500/20 transition-all">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-slate-700 rounded-lg overflow-hidden border border-white/5">
                                        {product.image ? (
                                            <img src={`/storage/${product.image}`} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-xs">📦</div>
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-sm font-black text-white uppercase group-hover:text-orange-500 transition-colors uppercase">{product.name}</div>
                                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">ID: {product.code}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-black text-white tracking-tighter">{product.warehouse_stock?.stock || 0} U</div>
                                    <div className="text-[10px] text-green-500 font-bold uppercase">Ready</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="vacez-card bg-slate-900 border-orange-500/5">
                    <h3 className="text-xl font-black text-white mb-6 flex items-center uppercase italic">
                        <span className="w-1 h-6 bg-orange-500 rounded-full mr-3"></span>
                        Kesehatan Stok Cabang
                    </h3>
                    <div className="relative h-64 flex items-end justify-around px-2 pb-4 border-b border-white/5">
                        {branchStockOverview.map((branch, i) => (
                            <div key={branch.id} className="flex flex-col items-center group w-1/4">
                                <div 
                                    className="w-12 bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-xl transition-all duration-700 relative group-hover:from-orange-500 group-hover:to-orange-300" 
                                    style={{ 
                                        height: `${Math.max(10, (branch.stocks_count / (totalProducts || 1)) * 100)}%`,
                                        transitionDelay: `${i * 100}ms`
                                    }}
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-orange-400 font-black text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                        {branch.stocks_count}
                                    </div>
                                </div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-4 group-hover:text-white transition-colors">
                                    {branch.name.split(' ')[1] || branch.name}
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em] text-center mt-6">Rasio SKU Terdistribusi vs Total SKU</p>
                </div>
            </div>
        </AdminLayout>
    );
}
