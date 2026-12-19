
const FILTRES = [
    { id: 'all', label: 'Tous les résultats' },
    { id: 'course', label: 'Formations' },
    { id: 'event', label: 'Événements' },
    { id: 'news', label: 'Articles' },
    { id: 'member', label: 'Membres' },
];

export default function Filters({ activeFilter, onFilterChange, counts = {} }) {
    return (
        <div className="st-rail -mx-5 flex snap-x items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {FILTRES.map((f) => {
                const actif = activeFilter === f.id;
                const total = counts[f.id];

                return (
                    <button
                        key={f.id}
                        type="button"
                        onClick={() => onFilterChange(f.id)}
                        aria-pressed={actif}
                        className="st-chip snap-start"
                    >
                        {actif && (
                            <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-sun)]" />
                        )}
                        {f.label}
                        {typeof total === 'number' && (
                            <span className="ml-1 tabular-nums opacity-60">{total}</span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
