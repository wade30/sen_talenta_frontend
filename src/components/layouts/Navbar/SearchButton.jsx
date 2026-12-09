import React from 'react';
import { HiOutlineSearch } from 'react-icons/hi';

export default function SearchButton({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="group p-2.5 xl:px-3.5 xl:py-2 flex items-center gap-2 bg-slate-100/80 dark:bg-slate-900/90 border border-transparent dark:border-slate-800 hover:border-violet-500/40 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer"
            title="Rechercher (⌘K)"
        >
            <HiOutlineSearch size={18} className="text-slate-500 dark:text-slate-400 group-hover:text-violet-600 dark:group-hover:text-violet-400" />
            <span className="hidden 2xl:inline text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                Rechercher...
            </span>
            <kbd className="hidden 2xl:inline-flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-slate-400">
                ⌘K
            </kbd>
        </button>
    );
}