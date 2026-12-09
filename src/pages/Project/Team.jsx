import React from 'react';

export default function Team({ project }) {
    // Membres de l'équipe dynamique avec secours sur le porteur du projet ou l'équipe par défaut
    const members = project?.team || [
        {
            name: project?.promoter || "Awa Diop",
            role: "Porteur de Projet & Fondatrice",
            img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
        },
        {
            name: "Sidi Dembélé",
            role: "Ingénieur Systèmes & Prototypage",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80"
        }
    ];

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-300">
            {/* En-tête de section */}
            <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider border-b border-slate-200/60 dark:border-slate-800 pb-3">
                Équipe Opérationnelle
            </h2>

            {/* Grille des membres */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {members.map((m, idx) => (
                    <div
                        key={idx}
                        className="flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/80 p-3 rounded-xl hover:border-blue-500/40 transition-colors"
                    >
                        <div className="w-11 h-11 rounded-lg bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200/50 dark:border-slate-700/50">
                            <img
                                src={m.img}
                                alt={m.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-wider truncate">
                                {m.name}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase mt-0.5 tracking-wide truncate">
                                {m.role}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}