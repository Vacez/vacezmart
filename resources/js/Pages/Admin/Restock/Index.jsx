import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';

export default function Index({ auth, requests }) {
    const handleApprove = (id) => {
        router.post(route('admin.restock.approve', id));
    };

    const handleReject = (id) => {
        router.post(route('admin.restock.reject', id));
    };

    return (
        <AdminLayout user={auth.user} header="Approval Stok Cabang">
            <Head title="Restock Requests" />

            <div className="vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden shadow-2xl">
                <div className="p-6 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
                    <h3 className="font-black text-white uppercase tracking-tighter italic">Queue Permintaan Restok</h3>
                    <div className="px-3 py-1 bg-orange-600/20 border border-orange-500/30 rounded-full text-[10px] font-black text-orange-500 underline underline-offset-4">
                        PENDING: {requests.filter(r => r.status === 'pending').length}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/5">
                        <thead className="bg-slate-800/50">
                            <tr>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">ID</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Branch Node</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Produk</th>
                                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Jumlah Qty</th>
                                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Status</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Aksi Kontrol</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {requests.map(req => (
                                <tr key={req.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6 text-xs text-slate-600">REQ-{req.id}</td>
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-black text-white group-hover:text-orange-400 transition-colors uppercase tracking-tight">{req.branch.name}</div>
                                        <div className="text-[10px] text-slate-500 font-bold">{req.branch.address}</div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-bold text-slate-300 uppercase">{req.product.name}</td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="text-2xl font-black text-orange-500 tracking-tighter">{req.quantity}</span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest 
                                            ${req.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 animate-pulse' : ''}
                                            ${req.status === 'approved' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : ''}
                                            ${req.status === 'rejected' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : ''}
                                        `}>
                                            ● {req.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        {req.status === 'pending' ? (
                                            <div className="inline-flex space-x-3 bg-slate-800/50 p-1.5 rounded-xl border border-white/5">
                                                <button 
                                                    onClick={() => handleApprove(req.id)} 
                                                    className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-all shadow-lg shadow-orange-600/20"
                                                >
                                                    Approve
                                                </button>
                                                <button 
                                                    onClick={() => handleReject(req.id)} 
                                                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="text-[10px] font-black text-slate-700 uppercase">Proses Selesai</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
