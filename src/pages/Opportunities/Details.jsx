import React from 'react';
import { HiOutlineX, HiOutlineDocumentText, HiOutlineShieldCheck, HiOutlineMail } from 'react-icons/hi';

export default function Details({ opportunity, onClose }) {
    if (!opportunity) return null;

    // Métadonnées sécurisées
    const organizationName = opportunity.organization || opportunity.company || "Organisation partenaire";
    const missionDescription = opportunity.description || "Aucune description disponible pour cette opportunité.";
    const eligibilityCriteria = opportunity.requirements || opportunity.criteria || "Ouvert aux créatifs, studios et entreprises enregistrés dans la région UEMOA/CEDEAO.";

    return (
        <div className="border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative transition-colors duration-300 font-sans antialiased">

            {/* Bouton pour fermer le volet d'informations */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le volet d'informations"
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer"
            >
                <HiOutlineX size={18} />
            </button>

            {/* Titre et Contexte de l'organisation émettrice */}
            <div className="space-y-1 pr-8">
                <span className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                    Cahier des charges complet
                </span>
                <h2 className="text-slate-900 dark:text-slate-100 font-black text-base sm:text-lg uppercase tracking-tight">
                    {opportunity.title}
                </h2>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Émis par : <strong className="text-slate-800 dark:text-slate-200 font-extrabold">{organizationName}</strong>
                </p>
            </div>

            {/* Description générale de la mission */}
            <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineDocumentText size={14} className="text-blue-600 dark:text-blue-400" /> Mission & Livrables attendus
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium leading-relaxed bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                    {missionDescription}
                </p>
            </div>

            {/* Exigences / Qualifications requises */}
            <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineShieldCheck size={14} className="text-blue-600 dark:text-blue-400" /> Prérequis & Éligibilité
                </h3>
                <p className="text-slate-700 dark:text-slate-200 text-xs font-semibold leading-relaxed border-l-2 border-blue-600 dark:border-blue-500 pl-4 py-1">
                    {eligibilityCriteria}
                </p>
            </div>

            {/* Actions de soumission de proposition */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                    type="button"
                    onClick={() => alert('Ouverture du formulaire de dépôt de dossier')}
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-[10px] px-6 py-3.5 rounded-2xl transition-all duration-200 shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
                >
                    <HiOutlineMail size={16} />
                    <span>Soumettre ma proposition technique</span>
                </button>
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-center sm:text-left">
                    Aucun frais de dépôt • Traitement sous 72h
                </span>
            </div>

        </div>
    );
}