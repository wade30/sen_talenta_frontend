import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineUserAdd, HiOutlineSparkles, HiArrowRight } from 'react-icons/hi';

export default function CTA() {
    return (
        <section className="w-full bg-transparent py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300 font-sans antialiased">

            {/* Halo lumineux d'arrière-plan externe animé */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-blue-600/20 dark:bg-blue-600/25 rounded-full blur-3xl pointer-events-none"
            />

            {/* Carte CTA principale animée au scroll */}
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600/95 via-sky-600/95 to-indigo-800/95 backdrop-blur-md rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-center text-white relative z-10 shadow-2xl shadow-blue-600/20 border border-blue-400/20 overflow-hidden group"
            >

                {/* Reflets lumineux d'arrière-plan internes */}
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-950/40 rounded-full blur-2xl pointer-events-none" />

                <div className="max-w-3xl mx-auto space-y-6 relative z-10">

                    {/* Badge supérieur */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wide bg-white/10 border border-white/20 text-blue-100 backdrop-blur-md shadow-inner"
                    >
                        <HiOutlineSparkles size={16} className="text-sky-300 animate-pulse" />
                        <span>Rejoignez l'Écosystème SEN TALENTA</span>
                    </motion.div>

                    {/* Titre d'action principal */}
                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight"
                    >
                        Faites décoller le potentiel créatif & entrepreneurial africain
                    </motion.h2>

                    {/* Description narrative */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-sky-100/90 text-xs sm:text-base font-medium leading-relaxed max-w-2xl mx-auto"
                    >
                        Que vous soyez un créateur en quête de financement et de mentorat, ou un investisseur désireux de participer activement au développement des Industries Culturelles et Créatives (ICC), votre place est ici.
                    </motion.p>

                    {/* Groupe de boutons d'action */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
                    >
                        <Link
                            to="/auth/register"
                            className="inline-flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs tracking-wide px-8 py-4 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group/btn"
                        >
                            <HiOutlineUserAdd size={18} className="text-sky-400 group-hover/btn:scale-110 transition-transform duration-300" />
                            <span>Créer mon profil créatif</span>
                        </Link>

                        <Link
                            to="/projects"
                            className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs tracking-wide px-8 py-4 rounded-2xl backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group/btn"
                        >
                            <span>Soutenir un projet</span>
                            <HiArrowRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                        </Link>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
}