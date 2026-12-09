import React from 'react';
import { HiOutlineFilter, HiOutlineChevronDown } from 'react-icons/hi';

export default function Filters({ selectedFilter = 'all', onFilterChange }) {
    const filterOptions = [
        { id: 'all', label: 'Tous les types' },
        { id: 'subvention', label: 'Bourses & Subventions' },
        { id: 'résidence', label: 'Résidences d\'artistes' },
        { id: 'appel', label: 'Appels à projets & Emplois' }
    ];

    const handleChange = (e) => {
        if (onFilterChange) {
            onFilterChange(e.target.value);
        }
    };

    return (
        <div className="relative w-full md:w-auto font-sans antialiased group">
            {/* Icône Filtre à gauche */}
            <HiOutlineFilter
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 pointer-events-none transition-colors duration-200"
            />

            {/* Menu Déroulant */}
            <select
                value={selectedFilter}
                onChange={handleChange}
                aria-label="Filtrer par type d'opportunité"
                className="w-full md:w-auto pl-10 pr-10 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200 outline-hidden focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 dark:focus:ring-blue-500/20 cursor-pointer appearance-none transition-all duration-200 shadow-xs"
            >
                {filterOptions.map((opt) => (
                    <option
                        key={opt.id}
                        value={opt.id}
                        className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 py-1 font-medium"
                    >
                        {opt.label}
                    </option>
                ))}
            </select>

            {/* Flèche d'indication personnalisée à droite */}
            <HiOutlineChevronDown
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 pointer-events-none transition-colors duration-200"
            />
        </div>
    );
}