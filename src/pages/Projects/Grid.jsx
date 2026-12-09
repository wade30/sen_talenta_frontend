import React from 'react';
import { Link } from 'react-router-dom';
import EmptyState from './EmptyState';

export default function Grid({ projects = [], onReset }) {
    if (projects.length === 0) {
        return <EmptyState onReset={onReset} />;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => {
                const projectId = p.id || idx;

                return (
                    <Link
                        key={projectId}
                        to={`/projects/${projectId}`}
                        className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between block"
                    >
                        <div className="space-y-4">
                            {/* Badges : Catégorie & Localisation */}
                            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                                <span className="text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-md">
                                    {p.category}
                                </span>
                                <span className="text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                    {p.location || "Sénégal"}
                                </span>
                            </div>

                            {/* Titre & Description */}
                            <div>
                                <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {p.title}
                                </h3>
                                <p className="text-xs text-slate-500 font-medium line-clamp-2 mt-2">
                                    {p.description}
                                </p>
                            </div>
                        </div>

                        {/* Statut & Action */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] font-extrabold uppercase">
                            <span className="text-emerald-600 dark:text-emerald-400">
                                {p.status || "En cours"}
                            </span>
                            <span className="text-blue-700 dark:text-blue-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                                Voir détail →
                            </span>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}