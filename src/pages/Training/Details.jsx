import React from 'react';
import { HiOutlineX, HiOutlineBookOpen, HiOutlineClipboardList, HiOutlineCheck } from 'react-icons/hi';

export default function Details({ course, onClose }) {
    if (!course) return null;

    // Utilisation du syllabus transmis ou fallback pédagogique
    const syllabusList = course.syllabus || [
        "Module 1 : Fondamentaux et cadre réglementaire",
        "Module 2 : Études de cas pratiques & Outils du secteur",
        "Module 3 : Montage du projet et stratégie d'exécution",
        "Module 4 : Évaluation finale & Restitution"
    ];

    return (
        <div className="border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl shadow-blue-500/5 space-y-6 relative animate-fadeIn transition-colors duration-300 font-sans antialiased">

            {/* Bouton Fermeture */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le volet d'informations"
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
                <HiOutlineX size={18} />
            </button>

            {/* Titre et contexte pédagogique */}
            <div className="space-y-1 pr-8">
                <span className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                    Programme d'études complet
                </span>
                <h2 className="text-slate-900 dark:text-slate-100 font-black text-base uppercase tracking-tight">
                    {course.title}
                </h2>
            </div>

            {/* Résumé de l'enseignement */}
            <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 inline-flex items-center gap-1.5">
                    <HiOutlineBookOpen size={14} className="text-blue-600 dark:text-blue-400" /> Objectifs d'apprentissage
                </h3>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium leading-relaxed bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                    {course.description}
                </p>
            </div>

            {/* Structure du cours (Syllabus) */}
            {syllabusList.length > 0 && (
                <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 inline-flex items-center gap-1.5">
                        <HiOutlineClipboardList size={14} className="text-blue-600 dark:text-blue-400" /> Structure du Cursus
                    </h3>
                    <ul className="space-y-2">
                        {syllabusList.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                <span className="w-5 h-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <HiOutlineCheck size={12} />
                                </span>
                                <span className="pt-0.5">{step}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* CTA Final de Pré-inscription */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                    type="button"
                    onClick={() => alert('Ouverture du portail d’inscription')}
                    className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-[10px] px-6 py-3.5 rounded-2xl transition-all duration-200 shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
                >
                    Déposer mon dossier d'inscription
                </button>
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-center sm:text-left">
                    Délivrance d'une attestation de réussite certifiée
                </span>
            </div>

        </div>
    );
}