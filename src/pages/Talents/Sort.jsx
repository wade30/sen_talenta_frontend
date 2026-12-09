import { HiChevronDown } from 'react-icons/hi';

export default function Sort({ value = 'popular', onChange }) {
    return (
        <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-bold tracking-wide text-slate-400 dark:text-slate-500 select-none">
                Trier par :
            </span>
            <div className="relative inline-block">
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="appearance-none bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-600 dark:focus:ring-blue-500 text-xs font-bold text-slate-900 dark:text-slate-100 pl-3 pr-8 py-2 rounded-xl outline-hidden cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-800/80 transition-all shadow-xs"
                >
                    <option value="popular">Popularité</option>
                    <option value="recent">Nouveaux membres</option>
                    <option value="experience">Années d'expérience</option>
                </select>
                <div className="absolute inset-y-0 right-2.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                    <HiChevronDown size={14} />
                </div>
            </div>
        </div>
    );
}