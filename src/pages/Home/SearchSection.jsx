import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineFilter, HiChevronDown, HiOutlineTag } from 'react-icons/hi';

export default function SearchSection() {
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');
    const [type, setType] = useState('all');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique de recherche à connecter avec React Router ou Redux/Context
        console.log({ searchQuery, category, type });
    };

    return (
        <section className="relative z-20 -mt-8 max-w-6xl mx-auto px-4 font-sans antialiased bg-transparent">
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/80 shadow-2xl shadow-blue-950/10 dark:shadow-slate-950/60 rounded-3xl p-4 sm:p-5 transition-colors duration-300 backdrop-blur-md"
            >
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">

                    {/* 1. Champ Recherche par mot-clé */}
                    <div className="sm:col-span-4 relative">
                        <HiOutlineSearch size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Projet, artiste, formation..."
                            className="w-full pl-11 pr-4 py-3.5 bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:bg-white/90 dark:focus:bg-slate-800/90 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-500 dark:placeholder:text-slate-400"
                        />
                    </div>

                    {/* 2. Filtre par Filières ICC */}
                    <div className="sm:col-span-3 relative">
                        <HiOutlineFilter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full pl-11 pr-10 py-3.5 bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:bg-white/90 dark:focus:bg-slate-800/90 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Toutes les filières ICC</option>
                            <option value="audiovisuel" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Audiovisuel & Cinéma</option>
                            <option value="musique" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Musique & Spectacle</option>
                            <option value="mode" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Mode & Design</option>
                            <option value="edition" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Édition & Presse</option>
                            <option value="crafts" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Artisanat d'Art</option>
                            <option value="gaming" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Jeu Vidéo & Média Web</option>
                        </select>
                        <HiChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>

                    {/* 3. Filtre par Type d'Entité */}
                    <div className="sm:col-span-3 relative">
                        <HiOutlineTag size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="w-full pl-11 pr-10 py-3.5 bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:bg-white/90 dark:focus:bg-slate-800/90 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="all" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Tous les types</option>
                            <option value="projects" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Projets à soutenir</option>
                            <option value="talents" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Talents & Créatifs</option>
                            <option value="programs" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Programmes & Incubations</option>
                            <option value="events" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Événements & Agenda</option>
                        </select>
                        <HiChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>

                    {/* 4. Bouton Soumettre */}
                    <div className="sm:col-span-2">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl py-3.5 transition-colors shadow-lg shadow-blue-600/25 cursor-pointer flex items-center justify-center gap-1.5"
                        >
                            <span>Rechercher</span>
                        </motion.button>
                    </div>

                </form>
            </motion.div>
        </section>
    );
}