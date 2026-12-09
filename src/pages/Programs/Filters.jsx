import { HiOutlineFilter, HiChevronDown } from 'react-icons/hi';

/**
 * Filtres par statut / critères
 * @param {string} selectedFilter - Filtre actuellement sélectionné
 * @param {function} onFilterChange - Callback lors du changement de filtre
 */
export default function Filters({ selectedFilter = 'all', onFilterChange }) {
    const filterOptions = [
        { id: 'all', label: 'Tous les statuts' },
        { id: 'open', label: 'Candidatures ouvertes' },
        { id: 'ongoing', label: 'En cours' },
        { id: 'upcoming', label: 'Bientôt disponible' }
    ];

    const handleChange = (e) => {
        if (onFilterChange) {
            onFilterChange(e.target.value);
        }
    };

    return (
        <div className="relative flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-auto group">
                {/* Icône de filtre */}
                <HiOutlineFilter
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 pointer-events-none transition-colors"
                />

                {/* Sélecteur de statut */}
                <select
                    value={selectedFilter}
                    onChange={handleChange}
                    className="w-full md:w-auto pl-10 pr-9 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl text-xs font-bold text-slate-900 dark:text-slate-100 outline-hidden focus:border-blue-600 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-600 dark:focus:ring-blue-500 cursor-pointer appearance-none transition-all shadow-xs"
                >
                    {filterOptions.map((option) => (
                        <option
                            key={option.id}
                            value={option.id}
                            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium"
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                {/* Flèche du Select */}
                <HiChevronDown
                    size={14}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-slate-500"
                />
            </div>
        </div>
    );
}