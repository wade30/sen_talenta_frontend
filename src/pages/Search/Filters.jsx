
export default function Filters({ activeFilter, onFilterChange }) {
    const filters = [
        { id: 'all', label: 'Tous les résultats' },
        { id: 'course', label: 'Formations' },
        { id: 'event', label: 'Événements' },
        { id: 'news', label: 'Articles' },
        { id: 'member', label: 'Membres' }
    ];

    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-900">
            {filters.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                    <button
                        key={f.id}
                        onClick={() => onFilterChange(f.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold  whitespace-nowrap transition-all ${
                            isActive
                                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                    >
                        {f.label}
                    </button>
                );
            })}
        </div>
    );
}