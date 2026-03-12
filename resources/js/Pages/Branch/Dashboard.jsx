import BranchLayout from '@/Layouts/BranchLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, stocks, pendingRequests }) {
    return (
        <BranchLayout
            user={auth.user}
            header={`${auth.user.branch?.name} Inventaris`}
        >
            <Head title="Branch Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="vacez-card bg-slate-900 border-orange-500/20 ring-1 ring-orange-500/30 group">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Restock Priority</div>
                            <div className="text-5xl font-black text-white mb-2 tracking-tighter">{pendingRequests}</div>
                            <p className="text-slate-500 text-sm">Pengajuan sedang diproses gudang pusat</p>
                        </div>
                        <Link href={route('branch.restock.index')} className="w-14 h-14 bg-orange-600 rounded-2xl flex items-center justify-center hover:bg-orange-500 transition-colors shadow-lg shadow-orange-600/30">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <div className="vacez-card bg-slate-900 border-orange-500/10">
                    <div className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Low Stock Alert</div>
                    <div className="text-5xl font-black text-white mb-2 tracking-tighter">
                        {stocks.filter(s => s.stock < 15).length}
                    </div>
                    <p className="text-slate-500 text-sm">Produk di bawah ambang batas (15 unit)</p>
                </div>
            </div>

            <div className="vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <h3 className="text-lg font-black text-white uppercase tracking-tighter italic underline underline-offset-8 decoration-orange-500/30">Daftar Inventaris Cabang</h3>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total: {stocks.length} SKU</div>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/5">
                        <thead>
                            <tr className="bg-slate-800/30">
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Barcode</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Identitas Produk</th>
                                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Stok</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 bg-slate-900/40">
                            {stocks.map(stock => (
                                <tr key={stock.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="w-14 h-14 bg-slate-800 rounded-xl overflow-hidden border border-white/5 shadow-2xl">
                                            {stock.product.image ? (
                                                <img src={`/storage/${stock.product.image}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-lg">📦</div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="bg-white p-2 rounded-xl shadow-inner inline-block">
                                            <img 
                                                src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${stock.product.barcode || 'VCM'}&scale=1&rotate=N&includetext`} 
                                                alt="barcode" 
                                                className="h-10 w-auto mix-blend-multiply"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="text-base font-black text-white group-hover:text-orange-500 transition-colors uppercase tracking-tight">{stock.product.name}</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{stock.product.code} | Rp {stock.product.price.toLocaleString()}</div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`text-3xl font-black tracking-tighter ${stock.stock < 15 ? 'text-red-500 animate-pulse' : 'text-orange-500'}`}>
                                            {stock.stock}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        {stock.stock < 15 ? (
                                            <span className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-black text-red-500 uppercase tracking-tighter shadow-lg shadow-red-500/10">
                                                ORDER SEGERA
                                            </span>
                                        ) : (
                                            <span className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-black text-green-500 uppercase tracking-tighter shadow-lg shadow-green-500/10">
                                                TERSEDIA
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </BranchLayout>
    );
}
