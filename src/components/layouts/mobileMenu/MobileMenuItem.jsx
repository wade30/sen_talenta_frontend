import React from 'react';
import { HiOutlineChevronRight } from 'react-icons/hi';

export default function MobileMenuItem({ label, href, icon: Icon, onClick }) {
    return (
        <a
            href={href || '#'}
            onClick={onClick}
            className="flex items-center justify-between p-3.5 rounded-2xl text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all"
        >
            <div className="flex items-center gap-3">
                {Icon && <Icon size={18} className="text-blue-600 dark:text-blue-400" />}
                <span>{label}</span>
            </div>
            <HiOutlineChevronRight size={14} className="text-slate-400" />
        </a>
    );
}