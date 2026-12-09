import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    HiOutlineViewGrid,
    HiOutlineUser,
    HiOutlineGift,
    HiOutlineCreditCard,
    HiOutlineAcademicCap,
    HiOutlineBell,
    HiOutlineCog,
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
    HiOutlineGlobeAlt,
    HiOutlineLocationMarker
} from 'react-icons/hi';

import { HiOutlineRocketLaunch } from 'react-icons/hi2';

export default function CreativeLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();

    // Menu de navigation dédié aux créateurs & porteurs de projets
    const navItems = [
        { label: 'Vue d\'ensemble', path: '/dashboard/creative', icon: HiOutlineViewGrid },
        { label: 'Mon Profil', path: '/dashboard/creative/profile', icon: HiOutlineUser },
        { label: 'Mes Projets', path: '/dashboard/creative/projects', icon: HiOutlineRocketLaunch },
        { label: 'Mes Campagnes', path: '/dashboard/creative/campaigns', icon: HiOutlineLocationMarker },
        { label: 'Soutiens & Dons', path: '/dashboard/creative/donations', icon: HiOutlineGift },
        { label: 'Portefeuille / Wallet', path: '/dashboard/creative/wallet', icon: HiOutlineCreditCard },
        { label: 'Mentorat', path: '/dashboard/creative/mentoring', icon: HiOutlineAcademicCap },
        { label: 'Notifications', path: '/dashboard/creative/notifications', icon: HiOutlineBell },
        { label: 'Paramètres', path: '/dashboard/creative/settings', icon: HiOutlineCog },
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex transition-colors duration-300 antialiased selection:bg-amber-500 selection:text-slate-950">

            {/* SIDEBAR */}
            <aside
                className={`${
                    isSidebarOpen ? 'w-64' : 'w-20'
                } transition-all duration-300 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-4 sticky top-0 h-screen z-20 shadow-sm`}
            >
                <div>
                    {/* Header Sidebar */}
                    <div className="flex items-center justify-between mb-8 px-2">
                        {isSidebarOpen ? (
                            <Link to="/dashboard/creative" className="text-xl font-black tracking-widest text-amber-500">
                                TALENTA <span className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-normal">Studio</span>
                            </Link>
                        ) : (
                            <Link to="/dashboard/creative" className="text-xl font-black text-amber-500">
                                T.
                            </Link>
                        )}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                            aria-label="Réduire/Agrandir la sidebar"
                        >
                            {isSidebarOpen ? <HiOutlineChevronLeft size={18} /> : <HiOutlineChevronRight size={18} />}
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)] pr-1 no-scrollbar">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    title={!isSidebarOpen ? item.label : undefined}
                                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                                        isActive
                                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                                    }`}
                                >
                                    <IconComponent size={20} className={isActive ? 'text-amber-500' : 'text-slate-400'} />
                                    {isSidebarOpen && <span className="truncate">{item.label}</span>}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer Sidebar (Profil Créatif) */}
                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 px-2 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-black text-amber-500 text-xs shrink-0">
                        CRE
                    </div>
                    {isSidebarOpen && (
                        <div className="overflow-hidden">
                            <p className="text-xs font-bold truncate text-slate-900 dark:text-slate-200">Espace Créateur</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">creative@talenta.com</p>
                        </div>
                    )}
                </div>
            </aside>

            {/* CONTENU PRINCIPAL */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header supérieur */}
                <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/50 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10 transition-colors duration-300">
                    <h1 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Espace Studio & Création
                    </h1>
                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                        >
                            <HiOutlineGlobeAlt size={16} />
                            <span>Découvrir la plateforme</span>
                        </Link>
                    </div>
                </header>

                {/* Injection des sous-pages (Overview, Profile, Projects, Wallet, etc.) */}
                <main className="flex-1 p-6 overflow-y-auto">
                    <Outlet />
                </main>
            </div>

        </div>
    );
}