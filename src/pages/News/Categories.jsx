
const CATEGORIES = [
    { id: 'all', name: 'Toutes les actus' },
    { id: 'music', name: 'Musique & Droit' },
    { id: 'cinema', name: 'Cinéma & Vidéo' },
    { id: 'tech', name: 'Digital & Tech' },
    { id: 'gaming', name: 'Gaming & VR' },
    { id: 'ecosystem', name: 'Écosystème' },
];

export default function Categories({ selectedCategory, onSelectCategory }) {
    return (
        <div role="group" aria-label="Catégories d’actualités" className="talenta-filter-rail st-rail -mx-5 flex snap-x items-center gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-1">
            {CATEGORIES.map((cat) => (
                <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={selectedCategory === cat.id}
                    className="st-chip snap-start"
                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
}
