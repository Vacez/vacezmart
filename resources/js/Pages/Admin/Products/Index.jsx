import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, products }) {
    const [editingProduct, setEditingProduct] = useState(null);
    const [viewingProduct, setViewingProduct] = useState(null);
    const [preview, setPreview] = useState(null);

    const { data, setData, post, reset, processing, errors } = useForm({
        code: '',
        barcode: '',
        name: '',
        price: '',
        stock: '',
        image: null,
        description: 'Produk tersedia untuk distribusi',
        _method: 'POST'
    });

    const startEdit = (product) => {
        setEditingProduct(product);
        setData({
            code: product.code || '',
            barcode: product.barcode || '',
            name: product.name,
            price: product.price,
            stock: product.warehouse_stock?.stock || 0,
            image: null,
            description: product.description || 'Produk tersedia untuk distribusi',
            _method: 'PATCH'
        });
        setPreview(product.image ? `/storage/${product.image}` : null);
    };

    const cancelEdit = () => {
        setEditingProduct(null);
        reset();
        setPreview(null);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingProduct) {
            router.post(route('admin.products.update', editingProduct.id), {
                ...data,
                _method: 'PATCH'
            }, {
                onSuccess: () => cancelEdit(),
                forceFormData: true
            });
        } else {
            post(route('admin.products.store'), {
                onSuccess: () => {
                    reset();
                    setPreview(null);
                },
                forceFormData: true
            });
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setData('image', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    return (
        <AdminLayout user={auth.user} header="Manajemen Inventaris Pusat">
            <Head title="Products" />

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Form Add/Edit Product */}
                <div className="vacez-card bg-slate-900 border-orange-500/10 h-fit sticky top-24 z-30 shadow-2xl">
                    <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tighter italic">
                        {editingProduct ? 'Update Data Produk' : 'Input Barang Baru'}
                    </h3>
                    <form onSubmit={submit} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Foto Produk</label>
                            <div className="relative group cursor-pointer">
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                                    onChange={handleImageChange}
                                />
                                <div className="h-32 w-full bg-slate-800 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center overflow-hidden transition-all group-hover:border-orange-500/50">
                                    {preview ? (
                                        <img src={preview} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-center">
                                            <div className="text-2xl mb-1">📸</div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase text-nowrap">Upload / Update Foto</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Kode Barang</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                    value={data.code}
                                    onChange={e => setData('code', e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Barcode Value</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                    value={data.barcode}
                                    onChange={e => setData('barcode', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Produk</label>
                            <input 
                                type="text" 
                                className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-bold"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Harga (Rp)</label>
                                <input 
                                    type="number" 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-white font-mono"
                                    value={data.price}
                                    onChange={e => setData('price', e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Stok Gudang</label>
                                <input 
                                    type="number" 
                                    className="w-full bg-slate-800 border-white/5 rounded-xl focus:border-orange-500 focus:ring-orange-500 text-orange-500 font-black"
                                    value={data.stock}
                                    onChange={e => setData('stock', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex space-x-3 pt-2">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="flex-1 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 active:scale-95 transition-all"
                            >
                                {editingProduct ? 'Perbarui Data' : 'Tambah Produk'}
                            </button>
                            {editingProduct && (
                                <button type="button" onClick={cancelEdit} className="px-6 py-4 bg-slate-800 text-slate-400 rounded-xl font-black uppercase tracking-widest hover:text-white transition-all">Batal</button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Product List */}
                <div className="lg:col-span-2 vacez-card bg-slate-900 border-orange-500/5 p-0 overflow-hidden relative">
                    <div className="p-6 bg-white/[0.02] border-b border-white/5 font-black text-white uppercase tracking-tighter flex items-center justify-between">
                        <span>Database Produk VacezMart</span>
                        <div className="text-[10px] text-slate-500 italic">Klik nama/barcode untuk detail</div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-white/5">
                            <thead>
                                <tr className="bg-slate-800/30">
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Visual</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Barkode Scannable</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Nama / Kode</th>
                                    <th className="px-6 py-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest">Stok</th>
                                    <th className="px-6 py-4 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {products.map(product => (
                                    <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4">
                                            <div 
                                                className="w-12 h-12 bg-slate-800 rounded-lg overflow-hidden border border-white/5 shadow-2xl cursor-pointer hover:border-orange-500 transition-all"
                                                onClick={() => setViewingProduct(product)}
                                            >
                                                {product.image ? (
                                                    <img src={`/storage/${product.image}`} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-xs text-nowrap">NO PIX</div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div 
                                                className="bg-white p-1 rounded border border-white/20 cursor-pointer hover:scale-105 transition-transform"
                                                onClick={() => setViewingProduct(product)}
                                            >
                                                <img 
                                                    src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${product.barcode || 'VCM'}&scale=1&rotate=N&includetext`} 
                                                    alt="barcode" 
                                                    className="h-8 w-auto mix-blend-multiply"
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-black text-white uppercase group-hover:text-orange-400 cursor-pointer transition-colors" onClick={() => setViewingProduct(product)}>
                                                {product.name}
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase font-black">{product.code}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-xl font-black ${product.warehouse_stock?.stock <= 5 ? 'text-red-500' : 'text-white'}`}>
                                                {product.warehouse_stock?.stock || 0}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex space-x-2">
                                                <button onClick={() => startEdit(product)} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-[10px] font-black hover:bg-orange-600 hover:text-white transition-all uppercase">Edit</button>
                                                <button onClick={() => { if(confirm('Hapus?')) post(route('admin.products.destroy', product.id), { _method: 'delete' }) }} className="px-3 py-1.5 bg-red-500/10 text-red-500 rounded-lg text-[10px] font-black hover:bg-red-500 transition-all uppercase">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Product Detail Modal */}
            {viewingProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-950/90 backdrop-blur-xl animate-in">
                    <div className="w-full max-w-xl bg-slate-900 border border-orange-500/20 rounded-[3rem] overflow-hidden shadow-[0_0_150px_rgba(249,115,22,0.2)] animate-slide-up">
                        <div className="relative h-80">
                            {viewingProduct.image ? (
                                <img src={`/storage/${viewingProduct.image}`} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-6xl">📦</div>
                            )}
                            <button onClick={() => setViewingProduct(null)} className="absolute top-6 right-6 w-12 h-12 bg-slate-950/80 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-red-500 hover:rotate-90 transition-all">✕</button>
                            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
                        </div>
                        
                        <div className="px-12 pb-14 -mt-12 relative z-10">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <div className="inline-block px-4 py-1.5 bg-orange-600 rounded-full text-[10px] font-black text-white uppercase tracking-widest mb-4">
                                        {viewingProduct.code}
                                    </div>
                                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none mb-2">
                                        {viewingProduct.name}
                                    </h2>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Authentic Barcode</div>
                                    <div className="bg-white p-3 rounded-2xl shadow-2xl">
                                        <img 
                                            src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${viewingProduct.barcode || 'VCM'}&scale=2&rotate=N&includetext`} 
                                            alt="barcode" 
                                            className="h-16 w-auto mix-blend-multiply"
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-8">
                                <div className="vacez-card bg-white/[0.03] border-white/5 p-6 rounded-[2rem]">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Commercial Price</div>
                                    <div className="text-3xl font-black text-white tracking-tighter">
                                        Rp {viewingProduct.price.toLocaleString()}
                                    </div>
                                </div>
                                <div className="vacez-card bg-orange-600/[0.07] border-orange-500/20 p-6 rounded-[2rem]">
                                    <div className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">Warehouse Capacity</div>
                                    <div className="text-4xl font-black text-white tracking-tighter">
                                        {viewingProduct.warehouse_stock?.stock || 0} <span className="text-xs text-slate-500 uppercase">Unit</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 py-4 px-6 bg-slate-800/50 border-l-4 border-orange-500 rounded-r-2xl">
                                <p className="text-slate-400 text-sm leading-relaxed italic">
                                    "{viewingProduct.description}"
                                </p>
                            </div>

                            <div className="mt-10 flex space-x-4">
                                <button 
                                    onClick={() => { setViewingProduct(null); startEdit(viewingProduct); }}
                                    className="flex-1 py-5 bg-orange-600 text-white rounded-[1.5rem] font-black uppercase tracking-[0.2em] shadow-xl shadow-orange-600/20 hover:-translate-y-1 transition-all active:scale-95"
                                >
                                    Konfigurasi Produk
                                </button>
                                <button className="px-8 py-5 bg-slate-800 text-white rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-slate-700 transition-all">
                                    Print
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
