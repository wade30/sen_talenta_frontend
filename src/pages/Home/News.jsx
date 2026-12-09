import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineNewspaper, HiOutlineArrowRight, HiOutlineCalendar } from 'react-icons/hi';

export default function News() {
    const articles = [
        {
            id: "news-1",
            title: "Lancement officiel de la plateforme Naatangue 2026",
            category: "Écosystème",
            date: "20 Juillet 2026"
        },
        {
            id: "news-2",
            title: "L'impact économique des ICC en Afrique de l'Ouest",
            category: "Rapport & Étude",
            date: "14 Juillet 2026"
        },
        {
            id: "news-3",
            title: "Guide pratique : Comment réussir son dossier de financement ICC",
            category: "Tutoriel & Conseil",
            date: "05 Juillet 2026"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <section className="py-16 lg:py-24 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 font-sans antialiased bg-transparent">

            {/* En-tête de section professionnel */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200/60 dark:border-slate-800/60 pb-8"
            >
                <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3.5 py-1 rounded-full shadow-xs">
                        <HiOutlineNewspaper size={14} />
                        Presse & Publications
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Dernières <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">Actualités</span>
                    </h2>
                    <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-xl leading-relaxed">
                        Décryptages, guides pratiques et temps forts du secteur des Industries Culturelles et Créatives.
                    </p>
                </div>

                <Link
                    to="/news"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                >
                    <span>Toutes les actualités</span>
                    <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </motion.div>

            {/* Grille des articles animée */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
            >
                {articles.map((item) => (
                    <motion.div key={item.id} variants={cardVariants} className="h-full">
                        <article
                            className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/80 shadow-xs hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between space-y-6 group h-full"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/50 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-blue-100 dark:border-blue-900/40">
                                        {item.category}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                                        <HiOutlineCalendar size={12} className="text-blue-600 dark:text-blue-400" />
                                        {item.date}
                                    </span>
                                </div>

                                <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug tracking-tight">
                                    {item.title}
                                </h3>
                            </div>

                            <Link
                                to={`/news/${item.id}`}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors pt-2 border-t border-slate-200/40 dark:border-slate-800/60"
                            >
                                <span>Lire l'article</span>
                                <HiOutlineArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                            </Link>
                        </article>
                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
}