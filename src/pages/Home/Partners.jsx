import { motion } from 'framer-motion';
import { HiOutlineUserGroup } from 'react-icons/hi';

export default function Partners() {
    const partners = [
        { name: "Foundiougne Hip Hop", type: "Culture & Musique" },
        { name: "NAATANGUE IN", type: "Incubation & Innovation", featured: true },
        { name: "IMPACT NAATANGUE", type: "Impact social et territoires" }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <section className="w-full bg-transparent py-12 lg:py-16 border-t border-slate-200/40 dark:border-slate-800/60 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">

                {/* En-tête de section animé */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="space-y-3"
                >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3.5 py-1 rounded-full shadow-xs">
                        <HiOutlineUserGroup size={14} />
                        Alliance Stratégique & Inception
                    </div>

                    <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
                        Porté conjointement par les acteurs majeurs de l'écosystème créatif, financier et technologique.
                    </p>
                </motion.div>

                {/* Grille des partenaires avec apparition séquentielle */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2"
                >
                    {partners.map((partner, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                            className={`px-6 py-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-1 backdrop-blur-md ${
                                partner.featured
                                    ? "bg-blue-50/70 dark:bg-blue-950/60 border-blue-300/80 dark:border-blue-700/80 shadow-xs hover:border-blue-400 dark:hover:border-blue-600"
                                    : "bg-white/80 dark:bg-slate-900/80 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/40 dark:hover:border-blue-500/40 shadow-xs hover:shadow-md hover:shadow-blue-600/5"
                            }`}
                        >
                            <span
                                className={`font-extrabold tracking-tight text-sm sm:text-base ${
                                    partner.featured
                                        ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 dark:from-blue-400 dark:to-sky-300"
                                        : "text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                }`}
                            >
                                {partner.name}
                            </span>
                            <span className="text-[11px] font-bold tracking-wide text-slate-600 dark:text-slate-400">
                                {partner.type}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}