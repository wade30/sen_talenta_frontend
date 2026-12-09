
export default function Categories({ selectedCategory, onSelectCategory }) {
    const categories = [
        { id: 'all', label: 'Toutes les questions' },
        { id: 'general', label: 'Général' },
        { id: 'courses', label: 'Formations & Cours' },
        { id: 'funding', label: 'Financement & Bourses' },
        { id: 'partnerships', label: 'Partenariats' }
    ];

    return (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-900">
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
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}