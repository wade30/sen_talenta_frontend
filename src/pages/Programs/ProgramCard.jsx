import { HiOutlineCalendar, HiOutlineBadgeCheck, HiOutlineArrowSmRight } from 'react-icons/hi';

export default function ProgramCard({ program, onSelect, isSelected }) {
    if (!program) return null;

    // Métadonnées sécurisées
    const durationText = program.duration || '6 Mois';
    const intensityText = program.type || program.intensity || 'Accompagnement';
    const deadlineText = program.deadline || '31 Oct. 2026';
    const cohortText = program.cohortSize || '15 Entreprises';
    const taglineText = program.tagline || program.description || '';
    const statusText = program.status || 'Ouvert';

    // Style dynamique du statut
    const getStatusStyle = (status) => {
        switch (status.toLowerCase()) {
            case 'ouvert':
                return 'text-emerald-600 dark:text-emerald-400';
            case 'en cours':
                return 'text-amber-600 dark:text-amber-400';
            case 'clôturé':
            case 'cloture':
                return 'text-slate-400 dark:text-slate-500';
            default:
                return 'text-emerald-600 dark:text-emerald-400';
        }
    };

    return (
        <div className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-5 ${
            isSelected
                ? 'border-blue-600 ring-2 ring-blue-600/20 shadow-blue-600/10'
                : 'border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40'
        }`}>

            {/* En-tête : Badge & Date limite */}
            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-slate-200/60 dark:border-slate-700/50 text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-md">
                        {durationText} • {intensityText}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-[11px] font-bold tracking-wide flex items-center gap-1">
                        <HiOutlineCalendar size={12} className="text-blue-600 dark:text-blue-400" /> Limite : {deadlineText}
                    </span>
                </div>

                <h3 className="text-slate-900 dark:text-white font-extrabold text-sm tracking-tight pt-1 group-hover:text-blue-600 transition-colors">
                    {program.title}
                </h3>

                {taglineText && (
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed line-clamp-2">
                        {taglineText}
                    </p>
                )}
            </div>

            {/* Caractéristiques rapides */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/80 p-3.5 rounded-xl text-[11px] font-bold tracking-wide">
                <div>
                    <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-0.5">Format Cohorte</span>
                    <span className="text-slate-800 dark:text-slate-200">{cohortText}</span>
                </div>
                <div className="text-right">
                    <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-0.5">Statut Appel</span>
                    <span className={`inline-flex items-center gap-1 font-bold ${getStatusStyle(statusText)}`}>
                        <HiOutlineBadgeCheck size={12} /> {statusText}
                    </span>
                </div>
            </div>

            {/* Bouton d'action */}
            <button
                type="button"
                onClick={onSelect}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wide text-[11px] py-3 rounded-xl transition-colors cursor-pointer shadow-xs group"
            >
                <span>Critères & Modalités</span>
                <HiOutlineArrowSmRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>

        </div>
    );
}