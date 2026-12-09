import React from 'react';

export default function MobileSidebarItem({ label, href, icon: Icon, isActive, badge, onClick }) {
    return (
        <a
            href={href || '#'}
            onClick={onClick}
            className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all ${
                isActive
                    ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
        >
            <div className="flex items-center gap-3">
                {Icon && <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'} />}
                <span>{label}</span>
            </div>
            {badge && (
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400'
                }`}>
                    {badge}
                </span>
            )}
        </a>
    );
}