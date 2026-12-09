import React from 'react';
import MobileMenuItem from './MobileMenuItem';
import { HiOutlineX, HiOutlineHome, HiOutlineFolder, HiOutlineSparkles, HiOutlineCalendar, HiOutlineUser } from 'react-icons/hi';

export default function MobileMenu({ isOpen, onClose }) {
    if (!isOpen) return null;

    const navItems = [
        { label: "Accueil", href: "/", icon: HiOutlineHome },
        { label: "Talents & Projets", href: "/talents", icon: HiOutlineFolder },
        { label: "Programmes", href: "/programs", icon: HiOutlineSparkles },
        { label: "Agenda", href: "/events", icon: HiOutlineCalendar },
    ];

    return (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white dark:bg-slate-950 p-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-700 bg-blue-50 dark:bg-blue-900/40 px-2.5 py-1 rounded-md">
                            Naatangue
                        </span>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                            <HiOutlineX size={20} />
                        </button>
                    </div>

                    <div className="flex flex-col space-y-1">
                        {navItems.map((item, idx) => (
                            <MobileMenuItem
                                key={idx}
                                label={item.label}
                                href={item.href}
                                icon={item.icon}
                                onClick={onClose}
                            />
                        ))}
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <a
                        href="/auth/login"
                        className="w-full bg-slate-900 dark:bg-blue-600 text-white font-black uppercase tracking-wider text-[10px] py-3.5 rounded-xl flex items-center justify-center gap-2"
                    >
                        <HiOutlineUser size={14} /> Espace Membre
                    </a>
                </div>
            </div>
        </div>
    );
}