import { HiOutlineX, HiOutlineCheckCircle, HiOutlineInformationCircle, HiOutlinePaperClip } from 'react-icons/hi';

export default function Details({ program, onClose }) {
    if (!program) return null;

    // Résilience des propriétés selon le format d'objet passé
    const description = program.desc || program.description || "Aucune description détaillée disponible pour ce programme.";
    const criteria = program.criteria || "Ouvert à toutes les entreprises et porteurs de projets créatifs des pays membres de l'UEMOA/CEDEAO.";

    return (
        <div className="border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6 relative transition-colors duration-300">

            {/* Bouton de fermeture */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Fermer les détails"
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer"
            >
                <HiOutlineX size={18} />
            </button>

            {/* Titre contextuel */}
            <div className="space-y-1 pr-8">
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 tracking-wide block">
                    Curriculum & Éligibilité
                </span>
                <h2 className="text-slate-900 dark:text-white font-bold text-base tracking-tight">
                    Détails de {program.title}
                </h2>
            </div>

            {/* Description Globale */}
            <div className="space-y-2">
                <h3 className="text-[11px] font-bold tracking-wide text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineInformationCircle size={14} className="text-blue-600 dark:text-blue-400" /> Description du cursus
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium leading-relaxed bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                    {description}
                </p>
            </div>

            {/* Critères de sélection */}
            <div className="space-y-2">
                <h3 className="text-[11px] font-bold tracking-wide text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineCheckCircle size={14} className="text-blue-600 dark:text-blue-400" /> Critères d'éligibilité
                </h3>
                <p className="text-slate-700 dark:text-slate-200 text-xs font-semibold leading-relaxed border-l-2 border-blue-600 dark:border-blue-500 pl-4 py-1">
                    {criteria}
                </p>
            </div>

            {/* Bouton d'action directe vers la candidature */}
            <div className="pt-2">
                <a
                    href="#apply"
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold tracking-wide text-[11px] px-6 py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-blue-600/20 hover:shadow-blue-600/30 active:scale-95 cursor-pointer"
                >
                    <HiOutlinePaperClip size={14} />
                    <span>Soumettre mon dossier de candidature</span>
                </a>
            </div>

        </div>
    );
}