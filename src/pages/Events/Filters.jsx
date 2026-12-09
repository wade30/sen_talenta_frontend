
export default function Filters({ selectedCategory, selectedType, onFilterChange }) {
    const categories = [
        { id: 'all', name: 'Toutes les catégories' },
        { id: 'music', name: 'Musique' },
        { id: 'cinema', name: 'Cinéma & Audiovisuel' },
        { id: 'arts', name: 'Arts Visuels' },
        { id: 'tech', name: 'Tech & Créativité' }
    ];

    const types = [
        { id: 'all', name: 'Tous les formats' },
        { id: 'onsite', name: 'Présentiel' },
        { id: 'online', name: 'Distanciel / Live' }
    ];

    return (
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
            {/* Filtres Catégories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onFilterChange('category', cat.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold  whitespace-nowrap transition-all ${
                            selectedCategory === cat.id
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Select Format */}
            <select
                value={selectedType}
                onChange={(e) => onFilterChange('type', e.target.value)}
                className="w-full md:w-auto px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 outline-none focus:border-amber-500 cursor-pointer"
            >
                {types.map((t) => (
                    <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                        {t.name}
                    </option>
                ))}
            </select>
        </div>
    );
}