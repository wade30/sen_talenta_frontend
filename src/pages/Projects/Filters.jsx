import React from 'react';
import { motion } from 'framer-motion';

export default function Filters({ activeFilters = { category: 'all', stage: 'all' }, onFilterChange }) {
    const categories = [
        { id: 'all', label: 'Toutes les catégories' },
        { id: 'musique', label: 'Musique & Édition' },
        { id: 'audiovisuel', label: 'Cinéma & Audiovisuel' },
        { id: 'mode', label: 'Mode & Design' },
        { id: 'arts', label: 'Arts Visuels' }
    ];

    const stages = [
        { id: 'all', label: 'Tous les statuts' },
        { id: 'incubated', label: 'Certifié & Incubé' },
        { id: 'ready', label: 'Prêt pour investissement' }
    ];

    // Extraction sécurisée avec valeurs par défaut
    const currentCategory = activeFilters?.category ?? 'all';
    const currentStage = activeFilters?.stage ?? 'all';

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 space-y-6 shadow-xs transition-colors duration-300 font-sans antialiased">
            {/* Filtrage par industrie créative */}
            <div className="space-y-2.5">
                <h3 className="text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">
                    Secteurs Culturels
                </h3>
                <div className="space-y-1.5">
                    {categories.map((cat) => {
                        const isActive = currentCategory === cat.id;
                        return (
                            <motion.button
                                key={cat.id}
                                whileHover={{ x: 2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onFilterChange && onFilterChange(prev => ({ ...prev, category: cat.id }))}
                                className={`w-full text-left text-xs px-2.5 py-2 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-bold border border-blue-200/60 dark:border-blue-800/60'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                {cat.label}
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Filtrage par niveau d'accompagnement */}
            <div className="space-y-2.5">
                <h3 className="text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">
                    Niveau d'Accompagnement
                </h3>
                <div className="space-y-1.5">
                    {stages.map((stage) => {
                        const isActive = currentStage === stage.id;
                        return (
                            <motion.button
                                key={stage.id}
                                whileHover={{ x: 2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onFilterChange && onFilterChange(prev => ({ ...prev, stage: stage.id }))}
                                className={`w-full text-left text-xs px-2.5 py-2 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-bold border border-blue-200/60 dark:border-blue-800/60'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                {stage.label}
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}