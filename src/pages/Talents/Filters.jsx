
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
        <div
            role="group"
            aria-label="Filtrer les talents"
            className="talenta-filter-rail st-rail flex items-center gap-2 overflow-x-auto"
        >
            {specialities.map((spec) => {
                const isActive = currentActive === spec.id;

                return (
                    <button
                        key={spec.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleChange(spec.id)}
                        className="st-chip shrink-0"
                    >
                        {spec.label}
                    </button>
                );
            })}
        </div>
    );
}
