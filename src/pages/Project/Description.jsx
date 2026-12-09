import React from 'react';

export default function Description({ project }) {
    // Métadonnées dynamique avec valeurs de secours (fallbacks)
    const titleText = project?.title || "Dakar Fashion Tech Hub";
    const descriptionText = project?.summary || project?.tagline || "Une initiative visant à valoriser les industries culturelles et créatives à travers l'innovation, le développement durable et le renforcement des capacités locales.";

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4 transition-colors duration-300">
            {/* En-tête de section */}
            <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider border-b border-slate-200/60 dark:border-slate-800 pb-3 flex items-center justify-between">
                <span>Présentation Générale</span>
                {project?.category && (
                    <span className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-widest bg-blue-50 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                        {project.category}
                    </span>
                )}
            </h2>

            {/* Corps du texte */}
            <div className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium leading-relaxed space-y-4">
                <p>
                    Le projet <strong className="text-slate-900 dark:text-white font-extrabold">{titleText}</strong> est une initiative visant à allier le savoir-faire artisanal traditionnel avec les technologies modernes, tout en optimisant l'impact culturel et économique à l'échelle régionale.
                </p>
                <p>
                    {descriptionText}
                </p>
                <p>
                    Grâce à ce modèle, nous réduisons les pertes de ressources et optimisons les cycles de production pour répondre aux exigences du marché tout en maintenant une politique stricte d'éco-responsabilité, d'inclusivité et d'éthique.
                </p>
            </div>
        </div>
    );
}