import { HiOutlineBuildingLibrary } from 'react-icons/hi2';

export function InstitutionalPartners({ list = [] }) {
    return (
        <section className="space-y-6 font-sans antialiased transition-colors duration-300">
            {/* En-tête de section */}
            <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
                    <HiOutlineBuildingLibrary className="text-blue-600 dark:text-blue-400" size={24} />
                    <span>Partenaires Institutionnels</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    Gouvernements, fondations et organismes de régulation
                </p>
            </div>

            {/* Grille de cartes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {list.length > 0 ? (
                    list.map((inst) => (
                        <div
                            key={inst.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 shadow-xs hover:border-blue-500/40 transition-all duration-200"
                        >
                            <div className="space-y-1 min-w-0">
                                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                    {inst.name}
                                </h3>
                                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                    {inst.location}
                                </p>
                            </div>
                            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-xl shrink-0">
                                {inst.type}
                            </span>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Aucun partenaire institutionnel répertorié pour le moment.
                    </div>
                )}
            </div>
        </section>
    );
}

export default InstitutionalPartners;