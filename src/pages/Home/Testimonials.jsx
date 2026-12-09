import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineChatAlt2, HiOutlineArrowRight, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const TESTIMONIALS = [
    {
        id: "test1",
        author: "Awa Diop",
        role: "Styliste & Fondatrice",
        category: "Cohorte Incubation 2025",
        quote: "TALENTA m'a permis de transformer mon collectif de mode en une marque structurée et éligible aux financements.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "test2",
        author: "Cheikh Oumar",
        role: "Investisseur Citoyen",
        category: "Réseau Business Angels",
        quote: "En tant que membre de la diaspora, je peux enfin investir directement dans des projets culturels traçables au Sénégal.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "test3",
        author: "Mariama Sarr",
        role: "Réalisatrice & Productrice",
        category: "Cinéma & Audiovisuel",
        quote: "Le réseau d'experts m'a accompagnée pour sécuriser un accord de coproduction internationale en moins de six mois.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "test4",
        author: "Mamadou Kane",
        role: "Fondateur Studio Sound",
        category: "Industries Musicales",
        quote: "Grâce au programme de mentorat, nous avons pu professionnaliser nos studios et tripler nos opportunités.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80"
    }
];

export default function Testimonials() {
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
            transition: {
                staggerChildren: 0.1,
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <section className="w-full bg-transparent py-16 lg:py-24 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

                {/* En-tête de section animé */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200/60 dark:border-slate-800/60 pb-8"
                >
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3.5 py-1 rounded-full shadow-xs">
                            <HiOutlineChatAlt2 size={14} />
                            Impact & Retours d'Expérience
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Ils construisent <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 dark:from-blue-400 dark:via-sky-400 dark:to-blue-300">l'avenir ICC</span> avec nous
                        </h2>
                        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-xl leading-relaxed">
                            Découvrez comment nos dispositifs d'accompagnement et de financement transforment le parcours des créateurs et investisseurs.
                        </p>
                    </div>

                    <Link
                        to="/testimonials"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Découvrir tous les témoignages</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des 4 cartes témoignages animées */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {TESTIMONIALS.map((item) => (
                        <motion.div key={item.id} variants={cardVariants}>
                            <Link
                                to="/testimonials"
                                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-blue-950/10 dark:hover:shadow-slate-950/60 transition-all duration-300 flex flex-col justify-between border border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                            >
                                <div>
                                    {/* Photo Portrait & Bouton favori */}
                                    <div className="relative h-48 overflow-hidden bg-slate-200/50 dark:bg-slate-800/50">
                                        <img
                                            src={item.image}
                                            alt={item.author}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.15 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={(e) => toggleFavorite(e, item.id)}
                                            aria-label="Ajouter aux favoris"
                                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md cursor-pointer backdrop-blur-xs"
                                        >
                                            {favorites[item.id] ? (
                                                <HiHeart size={18} className="text-rose-500" />
                                            ) : (
                                                <HiOutlineHeart size={18} />
                                            )}
                                        </motion.button>
                                    </div>

                                    {/* Contenu du témoignage */}
                                    <div className="p-4 space-y-1.5">
                                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {item.author}
                                        </h3>
                                        <p className="text-xs text-slate-700 dark:text-slate-300 font-medium line-clamp-2 italic leading-relaxed">
                                            "{item.quote}"
                                        </p>
                                    </div>
                                </div>

                                {/* Bas de carte : Rôle & Catégorie */}
                                <div className="p-4 pt-2 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                                    <span className="text-blue-600 dark:text-blue-400 font-semibold truncate">
                                        {item.role}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate ml-2">
                                        {item.category}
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