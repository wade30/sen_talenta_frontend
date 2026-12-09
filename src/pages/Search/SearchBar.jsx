import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ query, onQueryChange }) {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-amber-500">
                <HiOutlineSearch size={22} />
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Rechercher des formations, événements, articles, membres..."
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-12 py-4 text-xs sm:text-sm text-white placeholder-slate-500 font-medium outline-none focus:border-amber-500 transition-all shadow-xl shadow-black/40"
            />
            {query && (
                <button
                    onClick={() => onQueryChange('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors"
                >
                    <HiOutlineX size={18} />
                </button>
            )}
        </div>
    );
}