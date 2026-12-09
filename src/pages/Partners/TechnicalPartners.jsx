import { HiOutlineCog6Tooth } from 'react-icons/hi2';

export function TechnicalPartners({ list = [] }) {
    return (
        <section className="space-y-6 font-sans antialiased transition-colors duration-300">
            {/* En-tête de section */}
            <div className="space-y-1 group">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
                    <HiOutlineCog6Tooth className="text-blue-600 dark:text-blue-400 group-hover:rotate-90 transition-transform duration-500 ease-in-out" size={24} />
                    <span>Partenaires Techniques & LegalTech</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    Fournisseurs de solutions technologiques, juridiques et d'infrastructure
                </p>
            </div>

            {/* Grille de cartes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {list.length > 0 ? (
                    list.map((tech) => (
                        <div
                            key={tech.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2 shadow-xs hover:border-blue-500/40 transition-all duration-200"
                        >
                            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                                {tech.name}
                            </h3>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
                                {tech.service}
                            </p>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Aucun partenaire technique répertorié pour le moment.
                    </div>
                )}
            </div>
        </section>
    );
}

export default TechnicalPartners;