import 'react';
import { HiOutlineSearch } from 'react-icons/hi';

export default function SearchBar({ value, onChange }) {
    return (
        <div className="relative max-w-xl mx-auto w-full group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-700 transition-colors">
                <HiOutlineSearch size={20} />
            </div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Rechercher un artiste, un projet, une startup culturelle..."
                className="w-full bg-white border border-slate-200 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 rounded-2xl pl-12 pr-4 py-4 text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all shadow-sm"
            />
        </div>
    );
}