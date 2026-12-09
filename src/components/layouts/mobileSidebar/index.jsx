import React from 'react';
import MobileSidebarItem from './MobileSidebarItem';
import {
    HiOutlineX,
    HiOutlineHome,
    HiOutlineFolder,
    HiOutlineSparkles,
    HiOutlineCalendar,
    HiOutlineUser,
    HiOutlineCog
} from 'react-icons/hi';

export default function MobileSidebar({ isOpen, onClose, currentPath = '/dashboard' }) {
    if (!isOpen) return null;

    const navItems = [
        { label: "Tableau de Bord", href: "/dashboard", icon: HiOutlineHome },
        { label: "Mes Projets ICC", href: "/dashboard/projects", icon: HiOutlineFolder, badge: "2" },
        { label: "Candidatures TALENTA", href: "/dashboard/applications", icon: HiOutlineSparkles },
        { label: "Mon Agenda", href: "/dashboard/events", icon: HiOutlineCalendar },
        { label: "Mon Profil", href: "/dashboard/profile", icon: HiOutlineUser },
        { label: "Paramètres", href: "/dashboard/settings", icon: HiOutlineCog },
    ];

    return (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white dark:bg-slate-950 p-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-blue-700 text-white font-black text-xs flex items-center justify-center">
                                N
                            </div>
                            <span className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                                Naatangue Admin
                            </span>
                        </div>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                            <HiOutlineX size={20} />
                        </button>
                    </div>

                    <div className="space-y-1">
                        {navItems.map((item, idx) => (
                            <MobileSidebarItem
                                key={idx}
                                label={item.label}
                                href={item.href}
                                icon={item.icon}
                                badge={item.badge}
                                isActive={currentPath === item.href}
                                onClick={onClose}
                            />
                        ))}
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <a
                        href="/auth/logout"
                        className="w-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 font-black uppercase tracking-wider text-[10px] py-3.5 rounded-2xl flex items-center justify-center"
                    >
                        Déconnexion
                    </a>
                </div>
            </div>
        </div>
    );
}