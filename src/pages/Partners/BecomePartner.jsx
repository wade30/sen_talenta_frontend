import { HiOutlineCheckCircle } from 'react-icons/hi';

export function BecomePartner() {
    const reasons = [
        "Accès direct au vivier de talents et projets culturels à fort potentiel",
        "Co-création d'appels à projets, bourses et programmes de formation sur-mesure",
        "Visibilité renforcée au sein de l'écosystème ICC en Afrique et à l'international",
        "Rapports d'impact et suivi précis des projets financés"
    ];

    return (
        <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-8 sm:p-12 space-y-6 shadow-xs transition-colors duration-300 font-sans antialiased">
            <div className="space-y-2">
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 tracking-wide">
                    Pourquoi nous rejoindre ?
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Devenir Partenaire TALENTA
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {reasons.map((reason, idx) => (
                    <div
                        key={idx}
                        className="bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 flex items-start gap-3.5 hover:border-blue-500/40 transition-colors duration-200"
                    >
                        <HiOutlineCheckCircle className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" size={20} />
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                            {reason}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default BecomePartner;