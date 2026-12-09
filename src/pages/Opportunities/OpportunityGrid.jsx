import React, { useState } from 'react';
import OpportunityCard from './OpportunityCard';
import Details from './Details';
import { HiOutlineSearchCircle, HiOutlineRefresh } from 'react-icons/hi';

export default function OpportunityGrid({
                                            opportunities = [],
                                            searchQuery = '',
                                            category = 'all',
                                            filter = 'all',
                                            onReset
                                        }) {
    const [selectedOpportunity, setSelectedOpportunity] = useState(null);

    // Filtrage dynamique si les filtres sont appliqués en interne
    const filteredOpportunities = opportunities.filter((item) => {
        const matchesSearch = !searchQuery ||
            item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.organization?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = category === 'all' ||
            item.category?.toLowerCase().includes(category.toLowerCase());

        const matchesFilter = filter === 'all' ||
            item.type?.toLowerCase().includes(filter.toLowerCase());

        return matchesSearch && matchesCategory && matchesFilter;
    });

    const handleSelectOpportunity = (opp) => {
        if (selectedOpportunity?.id === opp.id) {
            setSelectedOpportunity(null);
        } else {
            setSelectedOpportunity(opp);
            window.scrollTo({ top: 350, behavior: 'smooth' });
        }
    };

    // Affichage de l'état vide
    if (!filteredOpportunities.length) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl text-center space-y-4 transition-colors duration-300 shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <HiOutlineSearchCircle size={32} />
                </div>
                <div className="space-y-1">
                    <h3 className="text-sm font-black uppercase text-slate-900 dark:text-slate-100 tracking-wider">
                        Aucune opportunité trouvée
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm font-medium leading-relaxed">
                        Aucun appel à projets ou financement ne correspond à vos critères actuels. Essayez de modifier vos filtres.
                    </p>
                </div>
                {onReset && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-800 dark:text-slate-200 hover:text-white dark:hover:text-white text-[10px] font-black uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                    >
                        <HiOutlineRefresh size={14} />
                        <span>Réinitialiser la recherche</span>
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Volet de Détails (s'affiche lorsqu'une opportunité est sélectionnée) */}
            {selectedOpportunity && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                    <Details
                        opportunity={selectedOpportunity}
                        onClose={() => setSelectedOpportunity(null)}
                    />
                </div>
            )}

            {/* Grille des Opportunités */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300">
                {filteredOpportunities.map((item) => (
                    <OpportunityCard
                        key={item.id}
                        opportunity={item}
                        isSelected={selectedOpportunity?.id === item.id}
                        onSelect={() => handleSelectOpportunity(item)}
                    />
                ))}
            </div>
        </div>
    );
}