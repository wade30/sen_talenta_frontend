import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ value = '', onChange }) {
    return (
        <div className="relative w-full group">
            {/* Icône de recherche */}
            <HiOutlineSearch
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition-colors pointer-events-none"
            />

            {/* Champ de recherche */}
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Rechercher un artiste, une compétence, une spécialité..."
                className="w-full pl-11 pr-10 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-hidden focus:border-blue-600 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-600 dark:focus:ring-blue-500 transition-all shadow-xs"
            />

            {/* Bouton pour effacer le champ */}
            {value && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                    aria-label="Effacer la recherche"
                >
                    <HiOutlineX size={16} />
                </button>
            )}
        </div>
    );
}