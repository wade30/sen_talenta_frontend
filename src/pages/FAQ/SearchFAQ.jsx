import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchFAQ({ searchQuery, onSearchChange }) {
    return (
        <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-amber-500">
                <HiOutlineSearch size={20} />
            </div>
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Rechercher un sujet (ex: financement, attestation, masterclass...)"
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-11 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 font-medium outline-none focus:border-amber-500 transition-all shadow-lg shadow-black/30"
            />
            {searchQuery && (
                <button
                    onClick={() => onSearchChange('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors"
                >
                    <HiOutlineX size={18} />
                </button>
            )}
        </div>
    );
}