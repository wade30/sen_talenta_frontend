import React from 'react';
import { HiOutlineFolderOpen } from 'react-icons/hi';

export default function EmptyState({ onReset }) {
    return (
        <div className="py-16 px-6 text-center space-y-4 max-w-sm mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            {/* Conteneur d'icône */}
            <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mx-auto border border-slate-200/60 dark:border-slate-700/50">
                <HiOutlineFolderOpen size={28} />
            </div>

            {/* Textes d'information */}
            <div className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                    Aucun projet trouvé
                </h4>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                    Essayez de modifier vos critères de recherche ou vos filtres.
                </p>
            </div>

            {/* Action de réinitialisation */}
            {onReset && (
                <button
                    onClick={onReset}
                    className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                >
                    Réinitialiser les filtres
                </button>
            )}
        </div>
    );
}