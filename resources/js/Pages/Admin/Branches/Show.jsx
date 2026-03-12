import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Show({ auth, branch, products = [] }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        product_id: '',
        quantity: '',
    });

    const submitStock = (e) => {
        e.preventDefault();
        post(route('admin.branches.add-stock', branch.id), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AdminLayout user={auth.user} header={`Manajemen Stok Cabang: ${branch.name}`}>
            <Head title={`Stok ${branch.name}`} />

            <div className="mb-8 flex items-center justify-between">
                <Link 
                    href={route('admin.branches.index')}
                    className="text-gray-500 hover:text-orange-500 font-black uppercase text-[10px] tracking-[0.2em] flex items-center space-x-2 transition-all"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Kembali ke Daftar Cabang</span>
                </Link>
                <div className="px-4 py-2 bg-slate-900 border border-orange-500/10 rounded-xl text-xs font-bold text-slate-400 uppercase tracking-tighter">
                    Lokasi: <span className="text-white ml-2">{branch.address}</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Form Tambah Stok */}
                <div className="vacez-card bg-slate-900 border-orange-500/10 h-fit">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-black text-white uppercase tracking-tighter italic">Alokasi Stok Pusat</h3>
                    </div>
                    
                    <form onSubmit={submitStock} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Pilih Produk</label>
                            <select 
                                className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                value={data.product_id}
                                onChange={e => setData('product_id', e.target.value)}
                            >
                                <option value="">-- Pilih Produk --</option>
                                {products.map(product => (
                                    <option key={product.id} value={product.id} disabled={!product.warehouse_stock || product.warehouse_stock.stock <= 0}>
                                        {product.name} (Sisa Pusat: {product.warehouse_stock?.stock || 0})
                                    </option>
                                ))}
                            </select>
                            {errors.product_id && <div className="text-red-500 text-[10px] font-bold">{errors.product_id}</div>}
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Jumlah Stok</label>
                            <input 
                                type="number" 
                                min="1"
                                placeholder="0"
                                className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-black text-xl"
                                value={data.quantity}
                                onChange={e => setData('quantity', e.target.value)}
                            />
                            {errors.quantity && <div className="text-red-500 text-[10px] font-bold">{errors.quantity}</div>}
                        </div>

                        <button 
                            type="submit" 
                            disabled={processing}
                            className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 active:scale-95 transition-all disabled:opacity-50"
                        >
                            Kirim ke Cabang
                        </button>
                    </form>
                </div>

                {/* Inventaris List */}
                <div className="lg:col-span-2 vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden shadow-2xl">
                    <div className="p-6 bg-white/[0.02] border-b border-white/5 font-black text-white uppercase tracking-tighter italic">Inventaris Real-time Cabang</div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-white/5">
                            <thead>
                                <tr className="bg-slate-800/30">
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Produk</th>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Kode</th>
                                    <th className="px-6 py-5 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Stok Cabang</th>
                                    <th className="px-6 py-5 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {branch.stocks.map(stock => (
                                    <tr key={stock.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-6">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 bg-slate-800 rounded-lg overflow-hidden border border-white/5 flex-shrink-0">
                                                    {stock.product.image ? (
                                                        <img src={`/storage/${stock.product.image}`} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-[10px]">📦</div>
                                                    )}
                                                </div>
                                                <div className="text-sm font-black text-white uppercase group-hover:text-orange-400 transition-colors truncate max-w-[150px]">{stock.product.name}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-xs font-mono text-slate-500">{stock.product.code}</td>
                                        <td className="px-6 py-6 text-center">
                                            <span className={`text-2xl font-black tracking-tighter ${stock.stock < 15 ? 'text-red-500' : 'text-orange-500'}`}>
                                                {stock.stock}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            {stock.stock < 15 ? (
                                                <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-black text-red-500 uppercase">Low</span>
                                            ) : (
                                                <span className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-black text-green-500 uppercase">Safe</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {branch.stocks.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-slate-600 italic">Cabang ini belum memiliki stok produk apapun dalam database lokalnya.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
