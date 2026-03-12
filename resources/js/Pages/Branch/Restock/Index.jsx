import BranchLayout from '@/Layouts/BranchLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ auth, products, myRequests }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        product_id: '',
        quantity: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('branch.restock.store'), {
            onSuccess: () => reset()
        });
    };

    return (
        <BranchLayout user={auth.user} header="Logistik & Restok">
            <Head title="Request Restock" />

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Request Form */}
                <div className="vacez-card bg-slate-900 border-orange-500/10 h-fit">
                    <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tighter italic">Buat Pengajuan</h3>
                    <form onSubmit={submit} className="space-y-6">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Pilih Produk Hub</label>
                            <select 
                                className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                value={data.product_id}
                                onChange={e => setData('product_id', e.target.value)}
                            >
                                <option value="" className="bg-slate-900">-- Pilih Barang --</option>
                                {products.map(p => <option key={p.id} value={p.id} className="bg-slate-900">{p.name}</option>)}
                            </select>
                            {errors.product_id && <div className="text-red-500 text-[10px] font-bold">{errors.product_id}</div>}
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Kuantitas Permintaan</label>
                            <input 
                                type="number" 
                                className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-orange-500 font-black text-2xl"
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
                            Kirim ke Gudang Pusat
                        </button>
                    </form>
                </div>

                {/* History List */}
                <div className="lg:col-span-2 vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden">
                    <div className="p-6 bg-white/[0.02] border-b border-white/5 font-black text-white uppercase tracking-tighter">Riwayat Pengajuan Stok</div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-white/5">
                            <thead>
                                <tr className="bg-slate-800/30">
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Waktu</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Item</th>
                                    <th className="px-6 py-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest">Qty</th>
                                    <th className="px-6 py-4 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {myRequests.map(req => (
                                    <tr key={req.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4 text-xs text-slate-500 font-mono">
                                            {new Date(req.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-black text-white uppercase">{req.product.name}</div>
                                            <div className="text-[10px] text-slate-500">ID-PRD: {req.product.id}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-xl font-black text-orange-500 tracking-tighter">{req.quantity}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter 
                                                ${req.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : ''}
                                                ${req.status === 'approved' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : ''}
                                                ${req.status === 'rejected' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : ''}
                                            `}>
                                                {req.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </BranchLayout>
    );
}
