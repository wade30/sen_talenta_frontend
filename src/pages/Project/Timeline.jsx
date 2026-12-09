import React from 'react';

export default function Timeline({ project }) {
    // Récupération des étapes depuis le projet ou fallback sur le planning standard
    const steps = project?.timeline || [
        {
            title: "Phase 1 : Finalisation de l'incubation",
            date: "Janvier - Mars 2026",
            desc: "Modélisation financière et validation technique des prototypes."
        },
        {
            title: "Phase 2 : Acquisition des équipements",
            date: "Avril 2026",
            desc: "Importation des outils spécialisés et aménagement de l'espace de travail local."
        },
        {
            title: "Phase 3 : Lancement de la production",
            date: "Juin 2026",
            desc: "Recrutement et formation de la première cohorte d'artisans et techniciens."
        }
    ];

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-300">
            {/* En-tête de la section */}
            <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider border-b border-slate-200/60 dark:border-slate-800 pb-3">
                Feuille de Route
            </h2>

            {/* Arborescence / Timeline */}
            <div className="space-y-6 border-l-2 border-slate-100 dark:border-slate-800 pl-4 ml-2">
                {steps.map((step, idx) => (
                    <div key={idx} className="relative space-y-1">
                        {/* Puce sur la ligne verticale */}
                        <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-500 border-2 border-white dark:border-slate-900 shadow-xs" />

                        {/* Date / Période */}
                        <span className="inline-block text-[10px] font-mono font-black text-blue-600 dark:text-blue-400 uppercase bg-blue-50 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                            {step.date}
                        </span>

                        {/* Titre de la phase */}
                        <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-tight pt-1">
                            {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}