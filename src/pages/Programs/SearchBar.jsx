import { HiOutlineSearch, HiX } from 'react-icons/hi';

/**
 * Champ de recherche textuel universel
 * @param {string} value - Valeur actuelle du champ
 * @param {function} onChange - Reçoit la nouvelle valeur textuelle
 * @param {string} placeholder - Placeholder personnalisable
 */
export default function SearchBar({
                                      value = '',
                                      onChange,
                                      placeholder = "Rechercher un programme, un mot-clé..."
                                  }) {
    const handleChange = (newValue) => {
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div className="relative flex-1 w-full group">
            {/* Icône Loupe */}
            <HiOutlineSearch
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 pointer-events-none transition-colors"
            />

            {/* Input Texte */}
            <input
                type="text"
                value={value}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-11 pr-10 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-hidden focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 dark:focus:ring-blue-500/20 transition-all duration-200 shadow-xs"
            />

            {/* Bouton de suppression rapide */}
            {value && (
                <button
                    type="button"
                    onClick={() => handleChange('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg transition-colors cursor-pointer"
                    aria-label="Effacer la recherche"
                >
                    <HiX size={14} />
                </button>
            )}
        </div>
    );
}