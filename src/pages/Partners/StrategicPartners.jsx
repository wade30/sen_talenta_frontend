import { HiOutlineSparkles } from 'react-icons/hi';

export function StrategicPartners({ list = [] }) {
    return (
        <section className="space-y-6 font-sans antialiased transition-colors duration-300">
            {/* En-tête de section */}
            <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
                    <HiOutlineSparkles className="text-blue-600 dark:text-blue-400" size={24} />
                    <span>Partenaires Stratégiques</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    Structures majeures co-développant les programmes de la plateforme
                </p>
            </div>

            {/* Grille de cartes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {list.length > 0 ? (
                    list.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full tracking-wide">
                                    {item.role}
                                </span>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 tracking-tight">
                                    {item.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Aucun partenaire stratégique répertorié pour le moment.
                    </div>
                )}
            </div>
        </section>
    );
}

export default StrategicPartners;