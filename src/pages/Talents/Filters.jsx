
export default function Filters({
                                    active,
                                    selectedCategory,
                                    onChange,
                                    onSelectCategory
                                }) {
    // Gestion de la rétrocompatibilité des props
    const currentActive = active || selectedCategory || 'all';
    const handleChange = onChange || onSelectCategory || (() => {});

    const specialities = [
        { id: 'all', label: 'Toutes les compétences' },
        { id: 'design', label: 'Design & Direction Artistique' },
        { id: 'audiovisuel', label: 'Cinéma & Vidéo' },
        { id: 'musique', label: 'Musique & Production' },
        { id: 'dispo', label: 'Disponibles immédiatement' }
    ];

    return (
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {specialities.map((spec) => {
                const isActive = currentActive === spec.id;

                return (
                    <button
                        key={spec.id}
                        onClick={() => handleChange(spec.id)}
                        className={`text-[11px] font-bold  tracking-wide px-4 py-2.5 rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
                            isActive
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xs dark:bg-blue-600 dark:border-blue-600'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                    >
                        {spec.label}
                    </button>
                );
            })}
        </div>
    );
}