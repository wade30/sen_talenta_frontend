import React from 'react';

export default function Budget({ project }) {
    // Récupération des lignes budgétaires depuis le projet ou fallback par défaut
    const budgetLines = project?.budgetLines || project?.budget || [
        { item: "Machines de découpe laser & impression 3D", amount: "5 500 000 FCFA", percentage: 55 },
        { item: "Aménagement de l'atelier & Stocks initiaux", amount: "2 500 000 FCFA", percentage: 25 },
        { item: "Fonds de roulement & Formalités légales", amount: "2 000 000 FCFA", percentage: 20 }
    ];

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-300">
            {/* En-tête de section */}
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider">
                    Allocation des Ressources
                </h2>
                {project?.targetText && (
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                        Total: {project.targetText}
                    </span>
                )}
            </div>

            {/* Liste des lignes budgétaires */}
            <div className="space-y-4">
                {budgetLines.map((line, idx) => (
                    <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-semibold gap-2">
                            <span className="text-slate-700 dark:text-slate-300 max-w-xs sm:max-w-md line-clamp-1">
                                {line.item}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400">
                                    {line.percentage}%
                                </span>
                                <span className="text-slate-900 dark:text-white font-black whitespace-nowrap">
                                    {line.amount}
                                </span>
                            </div>
                        </div>

                        {/* Barre de progression de l'allocation */}
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-600 to-sky-500 rounded-full transition-all duration-500"
                                style={{ width: `${line.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}