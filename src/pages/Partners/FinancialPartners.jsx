import { HiOutlineCurrencyDollar } from 'react-icons/hi';

export function FinancialPartners({ list = [] }) {
    return (
        <section className="space-y-6 font-sans antialiased transition-colors duration-300">
            {/* En-tête de section */}
            <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
                    <HiOutlineCurrencyDollar className="text-emerald-500 dark:text-emerald-400" size={24} />
                    <span>Partenaires Financiers & Fonds</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    Bailleurs et fonds apportant la capacité d'investissement et de subvention
                </p>
            </div>

            {/* Grille de cartes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {list.length > 0 ? (
                    list.map((fin) => (
                        <div
                            key={fin.id}
                            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs hover:border-blue-500/40 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold tracking-wide text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                                    {fin.reach}
                                </span>
                            </div>

                            <div className="space-y-1">
                                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
                                    {fin.name}
                                </h3>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
                                    {fin.category}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Aucun partenaire financier répertorié pour le moment.
                    </div>
                )}
            </div>
        </section>
    );
}

export default FinancialPartners;