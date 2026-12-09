import React from 'react';
import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ value = '', onChange }) {
    return (
        <div className="relative w-full group">
            {/* Icône de recherche */}
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition-colors">
                <HiOutlineSearch size={18} />
            </div>

            {/* Champ de saisie */}
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Filtrer par nom de projet ou de promoteur..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-600 dark:focus:ring-blue-500 rounded-xl pl-11 pr-10 py-3.5 text-xs font-medium text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-hidden transition-all shadow-xs"
            />

            {/* Bouton de réinitialisation rapide */}
            {value && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                    aria-label="Effacer la recherche"
                >
                    <HiOutlineX size={16} />
                </button>
            )}
        </div>
    );
}