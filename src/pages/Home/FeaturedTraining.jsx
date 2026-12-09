import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineArrowRight, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const MODULES = [
    {
        id: "m1",
        title: "Gestion de Projet Culturel & Modèles Économiques",
        category: "Management",
        instructor: "Cabinet SenTalenta",
        image: "/img/photos/cours-musique.jpeg",
        imagePosition: "center 25%",
        duration: "4 semaines",
        format: "En ligne / Hybride"
    },
    {
        id: "m2",
        title: "Droit d'Auteur, Contrats & Propriété Intellectuelle",
        category: "Juridique ICC",
        instructor: "Me Aminata Tall",
        image: "/img/photos/cours-cinema.jpeg",
        imagePosition: "center 25%",
        duration: "2 semaines",
        format: "Masterclass"
    },
    {
        id: "m3",
        title: "Levée de Fonds & Financements Hybrides pour les ICC",
        category: "Finance & Investment",
        instructor: "Ousmane Diallo",
        image: "/img/photos/cours-entrepreneuriat.jpeg",
        imagePosition: "center",
        duration: "3 semaines",
        format: "Certifiant"
    },
    {
        id: "m4",
        title: "Marketing Digital & Distribution de Contenus Créatifs",
        category: "Communication",
        instructor: "Fatou Sow",
        image: "/img/photos/cours-mode.jpeg",
        imagePosition: "center 20%",
        duration: "2 semaines",
        format: "En ligne"
    }
];

export default function FeaturedTraining() {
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
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/40 dark:border-slate-800/60 pb-6"
                >
                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3 py-1 rounded-full shadow-xs">
                            <HiOutlineAcademicCap size={14} />
                            Renforcement de capacités
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Formations & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">Masterclasses</span>
                        </h2>
                        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-2xl leading-relaxed">
                            Développez vos compétences entrepreneuriales et techniques grâce à des cursus certifiants conçus par des experts des ICC.
                        </p>
                    </div>

                    <Link
                        to="/training"
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Catalogue complet</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des cartes formations transparentes */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {MODULES.map((item) => (
                        <motion.div key={item.id} variants={cardVariants}>
                            <Link
                                to={`/training/${item.id}`}
                                className="bg-transparent hover:bg-slate-900/10 dark:hover:bg-slate-900/30 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                            >
                                <div>
                                    {/* Image & Bouton favori */}
                                    <div className="relative h-44 overflow-hidden bg-slate-200/50 dark:bg-slate-800/50">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                            decoding="async"
                                            style={{ objectPosition: item.imagePosition }}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <button
                                            onClick={(e) => toggleFavorite(e, item.id)}
                                            aria-label="Ajouter aux favoris"
                                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                                        >
                                            {favorites[item.id] ? (
                                                <HiHeart size={18} className="text-rose-500" />
                                            ) : (
                                                <HiOutlineHeart size={18} />
                                            )}
                                        </button>
                                    </div>

                                    {/* Contenu de la formation */}
                                    <div className="p-4 space-y-1.5">
                                        <p className="text-[11px] font-bold tracking-wide text-slate-600 dark:text-slate-400">
                                            {item.instructor}
                                        </p>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Bas de carte : Durée & Format */}
                                <div className="p-4 pt-3 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                                    <span className="text-blue-600 dark:text-blue-400 font-extrabold">
                                        {item.duration}
                                    </span>
                                    <span className="text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
                                        {item.format}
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