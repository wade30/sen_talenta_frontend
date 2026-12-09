import React from 'react';
import { HiOutlineSearch, HiX } from 'react-icons/hi';

export default function SearchBar({ value = '', onChange }) {
    const handleClear = () => {
        if (onChange) {
            onChange('');
        }
    };

    return (
        <div className="relative flex-1 w-full font-sans antialiased group">
            {/* Icône Loupe à gauche */}
            <HiOutlineSearch
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 pointer-events-none transition-colors duration-200"
            />

            {/* Champ de saisie */}
            <input
                type="text"
                value={value}
                onChange={(e) => onChange && onChange(e.target.value)}
                placeholder="Rechercher une bourse, un appel à projets, une résidence..."
                className="w-full pl-11 pr-10 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-hidden focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 dark:focus:ring-blue-500/20 transition-all duration-200 shadow-xs"
            />

            {/* Bouton pour effacer la recherche si du texte est présent */}
            {value && (
                <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Effacer la recherche"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-xl hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-all cursor-pointer active:scale-95"
                >
                    <HiX size={14} />
                </button>
            )}
        </div>
    );
}