import React from 'react';

export default function Filters({ activeFilters, onFilterChange }) {
    const handleRadioChange = (category, value) => {
        onFilterChange(prev => ({ ...prev, [category]: value }));
    };

    return (
        <div className="bg-white border border-slate-100 rounded-3xl p-6 space-y-6 shadow-sm sticky top-6">
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
                <h3 className="text-slate-900 font-black text-xs uppercase tracking-widest">Filtres</h3>
                <button
                    onClick={() => onFilterChange({})}
                    className="text-[10px] font-bold text-slate-400 hover:text-blue-700 uppercase tracking-wider transition-colors"
                >
                    Réinitialiser
                </button>
            </div>

            {/* Segment par Type d'Entité */}
            <div className="space-y-3">
                <h4 className="text-slate-800 font-extrabold text-[11px] uppercase tracking-wider">Type d'entité</h4>
                <div className="space-y-2">
                    {['Tous', 'Projets Structurés', 'Campagnes Actives', 'Talents'].map((type, idx) => (
                        <label key={idx} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600 hover:text-slate-900">
                            <input
                                type="radio"
                                name="entityType"
                                checked={activeFilters.entityType === type || (!activeFilters.entityType && type === 'Tous')}
                                onChange={() => handleRadioChange('entityType', type)}
                                className="w-4 h-4 text-blue-700 border-slate-300 focus:ring-blue-700 rounded-full"
                            />
                            {type}
                        </label>
                    ))}
                </div>
            </div>

            {/* Segment par Mécanisme de Financement */}
            <div className="space-y-3 pt-4 border-t border-slate-50">
                <h4 className="text-slate-800 font-extrabold text-[11px] uppercase tracking-wider">Financement éthique</h4>
                <div className="space-y-2">
                    {['Tous les modes', 'Crowdfunding', 'Investissement Citoyen', 'Subventions'].map((mode, idx) => (
                        <label key={idx} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600 hover:text-slate-900">
                            <input
                                type="radio"
                                name="fundingMode"
                                checked={activeFilters.fundingMode === mode || (!activeFilters.fundingMode && mode === 'Tous les modes')}
                                onChange={() => handleRadioChange('fundingMode', mode)}
                                className="w-4 h-4 text-blue-700 border-slate-300 focus:ring-blue-700 rounded-full"
                            />
                            {mode}
                        </label>
                    ))}
                </div>
            </div>

            {/* Statut d'Incubation TALENTA */}
            <div className="space-y-3 pt-4 border-t border-slate-50">
                <h4 className="text-slate-800 font-extrabold text-[11px] uppercase tracking-wider">Accompagnement</h4>
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600 hover:text-slate-900">
                    <input
                        type="checkbox"
                        checked={activeFilters.isIncubated || false}
                        onChange={(e) => onFilterChange(prev => ({ ...prev, isIncubated: e.target.checked }))}
                        className="w-4 h-4 text-blue-700 border-slate-300 focus:ring-blue-700 rounded-lg"
                    />
                    Certifié & Incubé
                </label>
            </div>
        </div>
    );
}