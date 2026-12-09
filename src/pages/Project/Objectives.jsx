import React from 'react';
import { HiOutlineCheckCircle } from 'react-icons/hi';

export default function Objectives({ project, items = [] }) {
    // Récupération des objectifs depuis le projet ou depuis la prop items, avec valeurs de secours
    const projectObjectives = project?.objectives || project?.goals;
    const list = (projectObjectives && projectObjectives.length > 0)
        ? projectObjectives
        : (items.length > 0 ? items : [
            "Former 30 jeunes techniciens aux métiers de l'image et du son.",
            "Produire 2 séries télévisées originales au cours des 18 premiers mois.",
            "Obtenir le Label de Qualité ICC et la conformité aux normes d'exportation."
        ]);

    return (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 transition-colors duration-300">
            <h3 className="text-sm font-black uppercase text-slate-900 dark:text-white tracking-wider border-b border-slate-200/60 dark:border-slate-800 pb-3">
                Objectifs Clés
            </h3>

            <ul className="space-y-3 pt-1">
                {list.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                        <HiOutlineCheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}