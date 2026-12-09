import React from 'react';
import { motion } from 'framer-motion';

export default function Statistics() {
    const stats = [
        { value: "1,29M+", label: "Investissements mobilisés", subtext: "FCFA réinjectés" },
        { value: "2 190+", label: "Contributeurs actifs", subtext: "Partenaires & Membres" },
        { value: "2 750+", label: "Opportunités créées", subtext: "Projets & Incubation" },
        { value: "200+", label: "Séances de mentorat", subtext: "Accompagnement dédié" },
    ];

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1],
                staggerChildren: 0.12
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 }
        }
    };

    return (
        <section className="py-8 font-sans antialiased bg-transparent">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* Carte conteneur semi-transparente avec verre dépoli */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="bg-white/80 dark:bg-slate-900/80 rounded-3xl p-6 sm:p-8 border border-slate-200/60 dark:border-slate-800/80 shadow-xl shadow-blue-950/10 dark:shadow-slate-950/60 transition-colors duration-300 backdrop-blur-md"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200/40 dark:divide-slate-800/60">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className={`space-y-1 sm:space-y-2 px-2 ${idx > 0 ? 'pt-4 md:pt-0' : ''}`}
                            >
                                <p className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 dark:from-blue-400 dark:via-sky-400 dark:to-blue-300 tracking-tight">
                                    {stat.value}
                                </p>
                                <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                                    {stat.label}
                                </p>
                                <p className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400">
                                    {stat.subtext}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}