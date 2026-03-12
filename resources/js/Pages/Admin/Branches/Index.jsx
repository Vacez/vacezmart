import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, branches, products = [] }) {
    const [editingBranch, setEditingBranch] = useState(null);

    const { data: branchData, setData: setBranchData, post: postBranch, patch: patchBranch, reset: resetBranch, processing: branchProcessing, errors: branchErrors } = useForm({
        name: '',
        address: '',
    });

    const { data: stockData, setData: setStockData, post: postStock, reset: resetStock, processing: stockProcessing, errors: stockErrors } = useForm({
        branch_id: '',
        product_id: '',
        quantity: '',
    });

    const submitBranch = (e) => {
        e.preventDefault();
        if (editingBranch) {
            patchBranch(route('admin.branches.update', editingBranch.id), {
                onSuccess: () => {
                    setEditingBranch(null);
                    resetBranch();
                }
            });
        } else {
            postBranch(route('admin.branches.store'), {
                onSuccess: () => resetBranch()
            });
        }
    };

    const submitQuickStock = (e) => {
        e.preventDefault();
        if (!stockData.branch_id) return;
        postStock(route('admin.branches.add-stock', stockData.branch_id), {
            onSuccess: () => resetStock(),
        });
    };

    const startEdit = (branch) => {
        setEditingBranch(branch);
        setBranchData({
            name: branch.name,
            address: branch.address
        });
    };

    const cancelEdit = () => {
        setEditingBranch(null);
        resetBranch();
    };

    return (
        <AdminLayout user={auth.user} header="Manajemen Unit & Distribusi">
            <Head title="Manajemen Cabang" />

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="space-y-8">
                    {/* Quick Stock Allocation */}
                    <div className="vacez-card bg-slate-900 border-orange-500/20 shadow-[0_0_50px_rgba(249,115,22,0.05)]">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-black text-white uppercase tracking-tighter italic">Kirim Stok Cepat</h3>
                        </div>
                        
                        <form onSubmit={submitQuickStock} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Cabang Tujuan</label>
                                <select 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                    value={stockData.branch_id}
                                    onChange={e => setStockData('branch_id', e.target.value)}
                                >
                                    <option value="">-- Pilih Cabang --</option>
                                    {branches.map(b => (
                                        <option key={b.id} value={b.id}>{b.name}</option>
                                    ))}
                                </select>
                                {stockErrors.branch_id && <div className="text-red-500 text-[10px] font-bold">{stockErrors.branch_id}</div>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Produk Pusat</label>
                                <select 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                    value={stockData.product_id}
                                    onChange={e => setStockData('product_id', e.target.value)}
                                >
                                    <option value="">-- Pilih Produk --</option>
                                    {products.map(p => (
                                        <option key={p.id} value={p.id} disabled={!p.warehouse_stock || p.warehouse_stock.stock <= 0}>
                                            {p.name} ({p.warehouse_stock?.stock || 0})
                                        </option>
                                    ))}
                                </select>
                                {stockErrors.product_id && <div className="text-red-500 text-[10px] font-bold">{stockErrors.product_id}</div>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Jumlah</label>
                                <input 
                                    type="number" 
                                    min="1"
                                    placeholder="0"
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-black"
                                    value={stockData.quantity}
                                    onChange={e => setStockData('quantity', e.target.value)}
                                />
                                {stockErrors.quantity && <div className="text-red-500 text-[10px] font-bold">{stockErrors.quantity}</div>}
                            </div>

                            <button 
                                type="submit" 
                                disabled={stockProcessing}
                                className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 active:scale-95 transition-all disabled:opacity-50"
                            >
                                Proses Kirim
                            </button>
                        </form>
                    </div>

                    {/* Form Add/Edit Branch */}
                    <div className="vacez-card bg-slate-900 border-orange-500/10 h-fit">
                        <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tighter italic">
                            {editingBranch ? 'Edit Data Cabang' : 'Daftarkan Cabang Baru'}
                        </h3>
                        <form onSubmit={submitBranch} className="space-y-5">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Cabang</label>
                                <input 
                                    type="text" 
                                    placeholder="Contoh: Cabang Tangerang"
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                    value={branchData.name}
                                    onChange={e => setBranchData('name', e.target.value)}
                                />
                                {branchErrors.name && <div className="text-red-500 text-[10px] font-bold">{branchErrors.name}</div>}
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Alamat Lengkap</label>
                                <textarea 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-medium"
                                    rows="2"
                                    value={branchData.address}
                                    onChange={e => setBranchData('address', e.target.value)}
                                ></textarea>
                                {branchErrors.address && <div className="text-red-500 text-[10px] font-bold">{branchErrors.address}</div>}
                            </div>
                            <div className="flex space-x-3">
                                <button 
                                    type="submit" 
                                    disabled={branchProcessing}
                                    className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-black uppercase tracking-widest border border-white/5 active:scale-95 transition-all"
                                >
                                    {editingBranch ? 'Simpan' : 'Daftarkan'}
                                </button>
                                {editingBranch && (
                                    <button 
                                        type="button"
                                        onClick={cancelEdit}
                                        className="px-6 py-4 bg-slate-800 text-slate-400 rounded-xl font-black uppercase tracking-widest hover:text-white transition-all"
                                    >
                                        Batal
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* Branch List */}
                <div className="lg:col-span-2 vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden shadow-2xl">
                    <div className="p-6 bg-white/[0.02] border-b border-white/5 font-black text-white uppercase tracking-tighter italic">Network Pusat & Cabang</div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-white/5">
                            <thead>
                                <tr className="bg-slate-800/30">
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">ID</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Info Cabang</th>
                                    <th className="px-6 py-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Status Stok</th>
                                    <th className="px-6 py-4 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Kontrol</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {branches.map(branch => (
                                    <tr key={branch.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4 text-xs text-slate-600 font-mono">BRN-{branch.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="text-base font-black text-white uppercase tracking-tight group-hover:text-orange-500 transition-colors">{branch.name}</div>
                                            <div className="text-[10px] text-slate-500 font-bold max-w-xs truncate uppercase tracking-tighter">{branch.address}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <Link 
                                                href={route('admin.branches.show', branch.id)}
                                                className="px-4 py-2 bg-orange-600/10 border border-orange-500/20 text-orange-500 rounded-lg text-[10px] font-black uppercase hover:bg-orange-600 hover:text-white transition-all shadow-lg shadow-orange-600/5"
                                            >
                                                Lihat Rincian Stok
                                            </Link>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex space-x-2">
                                                <button 
                                                    onClick={() => startEdit(branch)}
                                                    className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-[10px] font-black hover:bg-slate-700 transition-colors uppercase"
                                                >
                                                    Edit
                                                </button>
                                                <button 
                                                    onClick={() => { if(confirm('Hapus cabang ini? Semua data stok terkait akan hilang.')) postBranch(route('admin.branches.destroy', branch.id), { _method: 'delete' }) }}
                                                    className="px-3 py-1.5 bg-red-500/10 text-red-500 rounded-lg text-[10px] font-black hover:bg-red-500/20 transition-colors uppercase"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {branches.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-10 text-center text-slate-600 italic">Belum ada cabang terdaftar.</td>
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
