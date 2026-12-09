import React from 'react';

export default function Categories({ selectedCategory = 'all', onSelectCategory }) {
    const categories = [
        { id: 'all', name: 'Toutes les formations' },
        { id: 'Musique & Audio', name: 'Musique & Audio' },
        { id: 'Cinéma & Vidéo', name: 'Cinéma & Vidéo' },
        { id: 'Business & Droit', name: 'Business & Droit' },
        { id: 'Jeux Vidéo & Numérique', name: 'Digital & Content' }
    ];

    const handleCategoryClick = (id) => {
        if (onSelectCategory) {
            onSelectCategory(id);
        }
    };

    return (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar scrollbar-none transition-colors duration-300 font-sans antialiased">
            {categories.map((cat) => {
                const isActive = selectedCategory.toLowerCase() === cat.id.toLowerCase();
                return (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryClick(cat.id)}
                        className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                            isActive
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 hover:bg-blue-500'
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 dark:hover:border-blue-500/40'
                        }`}
                    >
                        {cat.name}
                    </button>
                );
            })}
        </div>
    );
}