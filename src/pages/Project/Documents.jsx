import React from 'react';
import { HiOutlineDocumentDownload } from 'react-icons/hi';

export default function Documents({ project, docs = [] }) {
    // Récupération des documents depuis le projet ou depuis la prop docs, avec valeurs de secours
    const projectDocs = project?.documents || project?.docs;
    const list = (projectDocs && projectDocs.length > 0)
        ? projectDocs
        : (docs.length > 0 ? docs : [
            { name: "Note d'intention artistique.pdf", size: "2.4 Mo" },
            { name: "Plan d'affaires prévisionnel.pdf", size: "1.8 Mo" }
        ]);

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-300">
            {/* En-tête de section */}
            <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider border-b border-slate-200/60 dark:border-slate-800 pb-3">
                Documents de Présentation
            </h2>

            {/* Liste des documents */}
            <div className="space-y-2">
                {list.map((doc, idx) => (
                    <div
                        key={idx}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/40 transition-colors group"
                    >
                        <div className="flex items-center gap-3 min-w-0 pr-2">
                            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-blue-100 dark:border-slate-700">
                                <HiOutlineDocumentDownload size={18} className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                            </div>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                                {doc.name}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                            <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
                                {doc.size}
                            </span>
                            <a
                                href={doc.url || "#"}
                                download={doc.name}
                                onClick={(e) => !doc.url && e.preventDefault()}
                                className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:underline px-2 py-1 bg-white dark:bg-slate-800 rounded-lg border border-slate-200/80 dark:border-slate-700 shadow-2xs"
                            >
                                Télécharger
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}