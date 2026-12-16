
const CATEGORIES = [
    { id: 'all', name: 'Toutes les catégories' },
    { id: 'music', name: 'Musique' },
    { id: 'cinema', name: 'Cinéma & Audiovisuel' },
    { id: 'arts', name: 'Arts Visuels' },
    { id: 'tech', name: 'Tech & Créativité' },
];

const TYPES = [
    { id: 'all', name: 'Tous les formats' },
    { id: 'onsite', name: 'Présentiel' },
    { id: 'online', name: 'Distanciel / Live' },
];

export default function Filters({ selectedCategory, selectedType, onFilterChange }) {
    return (
        <div className="talenta-filter-panel flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Catégories d’événements" className="talenta-filter-rail st-rail flex snap-x items-center gap-2 overflow-x-auto sm:flex-wrap">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => onFilterChange('category', cat.id)}
                        aria-pressed={selectedCategory === cat.id}
                        className="st-chip snap-start"
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            <div className="flex shrink-0 items-center gap-3">
                <label
                    htmlFor="filtre-format"
                    className="shrink-0 text-sm font-semibold text-[var(--st-muted)]"
                >
                    Format
                </label>
                <select
                    id="filtre-format"
                    value={selectedType}
                    onChange={(e) => onFilterChange('type', e.target.value)}
                    className="st-field w-full cursor-pointer sm:w-56"
                >
                    {TYPES.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
