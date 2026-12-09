
export default function Categories({ selectedCategory, onSelectCategory }) {
    const categories = [
        { id: 'all', name: 'Toutes les actus' },
        { id: 'music', name: 'Musique & Droit' },
        { id: 'cinema', name: 'Cinéma & Vidéo' },
        { id: 'tech', name: 'Digital & Tech' },
        { id: 'gaming', name: 'Gaming & VR' },
        { id: 'ecosystem', name: 'Écosystème' }
    ];

    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-900">
            {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                    <button
                        key={cat.id}
                        onClick={() => onSelectCategory(cat.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold  whitespace-nowrap transition-all ${
                            isActive
                                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                    >
                        {cat.name}
                    </button>
                );
            })}
        </div>
    );
}