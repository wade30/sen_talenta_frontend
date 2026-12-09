import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineArrowRight, HiOutlineLocationMarker, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const EVENTS = [
    {
        id: "e1",
        title: "Forum Économique des ICC 2026",
        date: "15 AOÛ",
        location: "Dakar, Sénégal",
        type: "Conférence",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "e2",
        title: "Masterclass : Financement Cinéma & Audiovisuel",
        date: "02 SEP",
        location: "En Ligne / Webinar",
        type: "Masterclass",
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "e3",
        title: "Salon du Design & des Arts Visuels",
        date: "18 SEP",
        location: "Saint-Louis, Sénégal",
        type: "Exposition",
        image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "e4",
        title: "Rencontre Networking : Musique & Digital",
        date: "05 OCT",
        location: "Thiès, Sénégal",
        type: "Networking",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80"
    }
];

export default function FeaturedEvents() {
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
        <section className="w-full bg-transparent py-16 lg:py-24 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

                {/* En-tête de section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200/60 dark:border-slate-800/60 pb-8"
                >
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3.5 py-1 rounded-full shadow-xs">
                            <HiOutlineCalendar size={14} />
                            Agenda culturel & affaires
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Prochains <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">Événements</span>
                        </h2>
                        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-xl leading-relaxed">
                            Ne manquez pas nos rencontres, tables rondes et forums dédiés au développement des industries créatives.
                        </p>
                    </div>

                    <Link
                        to="/events"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Voir tout l'agenda</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des 4 cartes événements animée */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {EVENTS.map((event) => {
                        const [day, month] = event.date.split(' ');

                        return (
                            <motion.div key={event.id} variants={cardVariants}>
                                <Link
                                    to={`/events/${event.id}`}
                                    className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col justify-between border border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                                >
                                    <div>
                                        {/* Image, Badge Date & Bouton favori */}
                                        <div className="relative h-48 overflow-hidden bg-slate-200/50 dark:bg-slate-800/50">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />

                                            {/* Badge Date */}
                                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-blue-600/90 backdrop-blur-md text-white font-black text-center shadow-md flex items-center gap-1.5">
                                                <span className="text-sm font-extrabold">{day}</span>
                                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">{month}</span>
                                            </div>

                                            {/* Bouton Favori */}
                                            <button
                                                onClick={(e) => toggleFavorite(e, event.id)}
                                                aria-label="Ajouter aux favoris"
                                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                                            >
                                                {favorites[event.id] ? (
                                                    <HiHeart size={18} className="text-rose-500" />
                                                ) : (
                                                    <HiOutlineHeart size={18} />
                                                )}
                                            </button>
                                        </div>

                                        {/* Contenu de l'événement */}
                                        <div className="p-4 space-y-1.5">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                                {event.type}
                                            </p>
                                            <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {event.title}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Bas de carte : Localisation & Flèche */}
                                    <div className="p-4 pt-2 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                                        <span className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 font-semibold truncate">
                                            <HiOutlineLocationMarker size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
                                            <span className="truncate">{event.location}</span>
                                        </span>
                                        <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                                            <HiOutlineArrowRight size={16} />
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
}