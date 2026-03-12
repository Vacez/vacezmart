import { useState } from 'react';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-gray-100 selection:bg-orange-500">
            {/* Sidebar / Topbar */}
            <nav className="bg-slate-900/50 backdrop-blur-xl border-b border-orange-500/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center space-x-10">
                            <Link href="/admin/dashboard" className="flex items-center space-x-3 group">
                                <div className="w-10 h-10 bg-gradient-to-tr from-orange-700 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                    <span className="text-white font-black text-xl">V</span>
                                </div>
                                <span className="font-black text-2xl tracking-tighter text-white uppercase">Vacez<span className="text-orange-500">Mart</span> <span className="text-xs font-normal text-slate-500 ml-1">Admin</span></span>
                            </Link>

                            <div className="hidden space-x-6 sm:flex">
                                <NavLink href={route('admin.dashboard')} active={route().current('admin.dashboard')} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors">
                                    Dashboard
                                </NavLink>
                                <NavLink href={route('admin.products.index')} active={route().current('admin.products.*')} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors">
                                    Gudang & Produk
                                </NavLink>
                                <NavLink href={route('admin.branches.index')} active={route().current('admin.branches.*')} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors">
                                    Manajemen Cabang
                                </NavLink>
                                <NavLink href={route('admin.restock.index')} active={route().current('admin.restock.*')} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors">
                                    Permintaan Stok
                                </NavLink>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="ms-3 relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="flex items-center px-4 py-2 bg-orange-600/10 border border-orange-500/20 text-orange-400 rounded-2xl hover:bg-orange-600/20 transition-all font-bold text-sm">
                                            {user.name}
                                            <svg className="ms-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content contentClasses="py-1 bg-slate-900 border border-orange-500/10">
                                        <Dropdown.Link href={route('profile.edit')} className="text-gray-300 hover:bg-orange-600/20">Profile</Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button" className="text-gray-300 hover:bg-orange-600/20">Log Out</Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="bg-slate-900/30 border-b border-orange-500/5 animate-in">
                    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl font-black text-white tracking-tight leading-none italic uppercase">
                            {header} <span className="inline-block w-3 h-3 bg-orange-500 rounded-full ml-2"></span>
                        </h2>
                    </div>
                </header>
            )}

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-slide-up">
                {/* Flash Messages */}
                {Object.keys(usePage().props.flash || {}).length > 0 && (usePage().props.flash.message || usePage().props.flash.error) && (
                    <div className="mb-8">
                        {usePage().props.flash.message && (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-500 px-6 py-4 rounded-2xl font-bold flex items-center space-x-3">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span>{usePage().props.flash.message}</span>
                            </div>
                        )}
                        {usePage().props.flash.error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-4 rounded-2xl font-bold flex items-center space-x-3">
                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                <span>{usePage().props.flash.error}</span>
                            </div>
                        )}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}
