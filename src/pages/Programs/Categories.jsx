
export default function Categories({ selectedCategory = 'all', onSelectCategory }) {
    const categories = [
        { id: 'all', label: 'Tous les dispositifs' },
        { id: 'incubation', label: 'Incubation Créative' },
        { id: 'acceleration', label: 'Accélération & Financement' },
        { id: 'bootcamp', label: 'Formations & Bootcamps' }
    ];

    return (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-4 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;

                return (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                        className={`text-[11px] font-extrabold  tracking-wide px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap cursor-pointer ${
                            isActive
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}