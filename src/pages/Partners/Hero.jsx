import { HiOutlineHand } from 'react-icons/hi';

export default function Hero() {
    return (
        <section className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20 text-center relative overflow-hidden transition-colors duration-300 font-sans antialiased">

            {/* Halos lumineux d'arrière-plan Blue / Sky */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
                {/* Badge Blue Écosystème */}
                <span className="inline-flex items-center gap-2 bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-xs">
                    <HiOutlineHand size={16} className="text-blue-600 dark:text-blue-400" />
                    <span>Écosystème & Alliances</span>
                </span>

                {/* Titre principal */}
                <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
                    Nos Partenaires & Alliés
                </h1>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
                    Découvrez les institutions, fonds d'investissement, entreprises tech et groupes médias qui soutiennent l'essor des créateurs et des entreprises culturelles sur TALENTA.
                </p>
            </div>
        </section>
    );
}