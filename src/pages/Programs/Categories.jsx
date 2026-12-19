
const CATEGORIES = [
    { id: 'all', label: 'Tous les secteurs' },
    { id: 'Musique & Audio', label: 'Musique & Audio' },
    { id: 'Cinéma & Vidéo', label: 'Cinéma & Vidéo' },
    { id: 'Mode & Design', label: 'Mode & Design' },
    { id: 'Jeux Vidéo & Tech', label: 'Jeux Vidéo & Tech' },
    { id: 'Arts Visuels', label: 'Arts Visuels' },
];

export default function Categories({ selectedCategory = 'all', onSelectCategory }) {
    return (
        <div role="group" aria-label="Secteurs des programmes" className="talenta-filter-rail st-rail flex snap-x items-center gap-2 overflow-x-auto px-1 sm:flex-wrap">
            {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;

                return (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                        aria-pressed={isActive}
                        className="st-chip shrink-0 snap-start"
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}
