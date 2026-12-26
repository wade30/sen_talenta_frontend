
const CATEGORIES = [
    { id: 'all', label: 'Toutes les questions' },
    { id: 'general', label: 'Général' },
    { id: 'courses', label: 'Formations & cours' },
    { id: 'funding', label: 'Financement & bourses' },
    { id: 'partnerships', label: 'Partenariats' },
];

export default function Categories({ selectedCategory, onSelectCategory, counts = {} }) {
    return (
        <nav aria-label="Catégories de la FAQ">
            <p className="st-kicker text-[var(--st-muted)]">Rubriques</p>

            <ul className="mt-3 border-t border-[var(--st-line)]">
                {CATEGORIES.map((cat) => {
                    const actif = selectedCategory === cat.id;
                    const total = counts[cat.id];

                    return (
                        <li key={cat.id} className="border-b border-[var(--st-line)]">
                            <button
                                type="button"
                                onClick={() => onSelectCategory(cat.id)}
                                aria-pressed={actif}
                                className={`flex w-full items-center justify-between gap-3 py-3 text-left text-[13px] transition-colors ${
                                    actif
                                        ? 'font-semibold text-[var(--st-terra)]'
                                        : 'text-[var(--st-muted)] hover:text-[var(--st-ink)]'
                                }`}
                            >
                                <span className="flex items-center gap-2.5">
                                    <span
                                        aria-hidden="true"
                                        className={`size-1.5 rotate-45 ${
                                            actif ? 'bg-[var(--st-terra)]' : 'bg-transparent'
                                        }`}
                                    />
                                    {cat.label}
                                </span>
                                {typeof total === 'number' && (
                                    <span className="st-num shrink-0 text-[var(--st-muted)]">
                                        {String(total).padStart(2, '0')}
                                    </span>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
