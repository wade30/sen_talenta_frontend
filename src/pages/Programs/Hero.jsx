import { motion } from 'framer-motion';
import { HiOutlineAcademicCap } from 'react-icons/hi';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-slate-100/60 dark:bg-slate-900/60 border-b border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-20 text-center transition-colors duration-300">

            {/* Lueurs d'arrière-plan immersives */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 right-1/3 translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sky-500/10 dark:bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">

                {/* Badge d'en-tête */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex justify-center"
                >
                    <span className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold tracking-wide shadow-xs backdrop-blur-md">
                        <HiOutlineAcademicCap size={16} className="text-blue-600 dark:text-blue-400" />
                        Hub d'Incubation & EdTech
                    </span>
                </motion.div>

                {/* Titre Principal */}
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight"
                >
                    Programmes d'Accompagnement TALENTA
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed"
                >
                    Développez vos compétences entrepreneuriales, accédez au mentoring d'experts et structurez vos projets créatifs pour les préparer à l'investissement.
                </motion.p>

            </div>
        </section>
    );
}