import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlineSparkles, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const PROGRAMS = [
    {
        id: 1,
        title: "Créateurs & Artistes",
        subtitle: "Musique, arts visuels, cinéma, mode et artisanat d'art",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
        link: "/programs/artiste"
    },
    {
        id: 2,
        title: "Startups & Industries ICC",
        subtitle: "Entreprises culturelles, studios et structures de production",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
        link: "/programs/entreprises"
    },
    {
        id: 3,
        title: "Investisseurs & Mécènes",
        subtitle: "Business angels, fonds d'impact et partenaires culturels",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
        link: "/programs/investisseurs"
    },
    {
        id: 4,
        title: "Mentors & Experts",
        subtitle: "Professionnels du secteur, coaches et formateurs certifiés",
        image: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=600&q=80",
        link: "/programs/mentors"
    }
];

export default function FeaturedPrograms() {
    const [favorites, setFavorites] = useState({});

    const toggleFavorite = (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    };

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
        <section className="w-full bg-transparent py-8 lg:py-12 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

                {/* En-tête de section SenTalenta */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-6"
                >
                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/80 backdrop-blur-md border border-blue-200/80 dark:border-blue-800/60 px-3 py-1 rounded-full shadow-xs">
                            <HiOutlineSparkles size={13} />
                            Programmes & Accompagnement
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            L'Écosystème <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">SenTalenta</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-2xl leading-relaxed">
                            Des parcours d'accompagnement et de financement dédiés à la structuration des talents et des entreprises créatives émergentes.
                        </p>
                    </div>

                    <Link
                        to="/programs"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Découvrir tous les programmes</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des 4 cartes programmes animée */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {PROGRAMS.map((program) => (
                        <motion.div key={program.id} variants={cardVariants}>
                            <Link
                                to={program.link}
                                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                            >
                                <div>
                                    {/* Image & Bouton favori */}
                                    <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-800">
                                        <img
                                            src={program.image}
                                            alt={program.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <button
                                            onClick={(e) => toggleFavorite(e, program.id)}
                                            aria-label="Ajouter aux favoris"
                                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                                        >
                                            {favorites[program.id] ? (
                                                <HiHeart size={18} className="text-rose-500" />
                                            ) : (
                                                <HiOutlineHeart size={18} />
                                            )}
                                        </button>
                                    </div>

                                    {/* Contenu principal */}
                                    <div className="p-4 space-y-1.5">
                                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {program.title}
                                        </h3>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-2">
                                            {program.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Bas de carte : Action & Flèche */}
                                <div className="p-4 pt-3 border-t border-slate-100/80 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                        En savoir plus
                                    </span>
                                    <span className="group-hover:translate-x-1 transition-transform">
                                        <HiOutlineArrowRight size={16} />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}