import  { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlineUserGroup, HiOutlineHeart, HiHeart, HiOutlineLocationMarker } from 'react-icons/hi';

const FEATURED_TALENTS = [
    {
        id: "t1",
        name: "Malick Fall",
        role: "Directeur Artistique & Designer",
        location: "Dakar, Sénégal",
        image: "/img/avatars/a5.jpg"
    },
    {
        id: "t2",
        name: "Selma Camara",
        role: "Réalisatrice & Scénariste",
        location: "Saint-Louis, Sénégal",
        image: "/img/avatars/a2.jpg"
    },
    {
        id: "t3",
        name: "Khadim Ndiaye",
        role: "Producteur de Musique",
        location: "Thiès, Sénégal",
        image: "/img/avatars/a1.jpg"
    },
    {
        id: "t4",
        name: "Aïda Bâ",
        role: "Styliste & Modéliste 3D",
        location: "Ziguinchor, Sénégal",
        image: "/img/avatars/a4.jpg"
    }
];

export default function FeaturedTalents() {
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
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800/60 pb-6"
                >
                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3 py-1 rounded-full shadow-xs">
                            <HiOutlineUserGroup size={14} />
                            Communauté Créative ICC
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Talents à la <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 dark:from-blue-400 dark:via-sky-400 dark:to-blue-300">Une</span>
                        </h2>
                        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-xl leading-relaxed">
                            Interconnectez-vous avec des profils créatifs d'exception, prêts à collaborer sur vos projets ou rejoindre nos cohortes.
                        </p>
                    </div>

                    <Link
                        to="/talents"
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Explorer tous les talents</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des 4 cartes talents animée */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {FEATURED_TALENTS.map((talent) => (
                        <motion.div key={talent.id} variants={cardVariants}>
                            <Link
                                to={`/talents/${talent.id}`}
                                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col justify-between border border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                            >
                                <div>
                                    {/* Photo & Bouton favori */}
                                    <div className="relative h-44 overflow-hidden bg-slate-200/50 dark:bg-slate-800/50">
                                        <img
                                            src={talent.image}
                                            alt={talent.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <button
                                            onClick={(e) => toggleFavorite(e, talent.id)}
                                            aria-label="Ajouter aux favoris"
                                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer backdrop-blur-xs"
                                        >
                                            {favorites[talent.id] ? (
                                                <HiHeart size={18} className="text-rose-500" />
                                            ) : (
                                                <HiOutlineHeart size={18} />
                                            )}
                                        </button>
                                    </div>

                                    {/* Profil du talent */}
                                    <div className="p-4 space-y-1.5">
                                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {talent.name}
                                        </h3>
                                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold line-clamp-1">
                                            {talent.role}
                                        </p>
                                    </div>
                                </div>

                                {/* Bas de carte : Localisation & Flèche */}
                                <div className="p-4 pt-3 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                                    <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-semibold truncate">
                                        <HiOutlineLocationMarker size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
                                        <span className="truncate">{talent.location}</span>
                                    </span>
                                    <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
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