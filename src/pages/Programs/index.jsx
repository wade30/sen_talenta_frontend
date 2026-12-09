import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../Programs/Hero';
import SearchBar from '../Programs/SearchBar';
import Filters from '../Programs/Filters';
import Categories from '../Programs/Categories';
import ProgramGrid from '../Programs/ProgramGrid';
import Pagination from '../Programs/Pagination';
import CTA from '../Programs/CTA';

export default function Programs() {
    // États de filtrage, recherche et pagination
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 6;

    // Jeux de données des programmes d'incubation/formation
    const mockPrograms = [
        {
            id: 'incubation-musique-2026',
            title: 'Programme d\'Incubation Music Business',
            category: 'Musique & Audio',
            duration: '6 Mois',
            type: 'Accompagnement',
            status: 'Ouvert',
            description: 'Coaching intensif sur le droit d\'auteur, le publishing et la structuration juridique de labels.',
            image: '/images/programs/music-biz.jpg'
        },
        {
            id: 'bootcamp-cinema-audiovisuel',
            title: 'Bootcamp Production Audiovisuelle',
            category: 'Cinéma & Vidéo',
            duration: '3 Mois',
            type: 'Formation',
            status: 'En cours',
            description: 'Formation pratique à la gestion de budget de tournage et à la recherche de coproducteurs.',
            image: '/images/programs/cinema.jpg'
        },
        {
            id: 'labellisation-mode-textile',
            title: 'Labellisation & Export Style & Fashion',
            category: 'Mode & Design',
            duration: '4 Mois',
            type: 'Labellisation',
            status: 'Ouvert',
            description: 'Accompagnement à la mise aux normes internationales et accès aux salons d\'export textile.',
            image: '/images/programs/fashion.jpg'
        },
        {
            id: 'acceleration-tech-creatives',
            title: 'TALENTA Acceleration Creative Tech',
            category: 'Jeux Vidéo & Tech',
            duration: '6 Mois',
            type: 'Accompagnement',
            status: 'Ouvert',
            description: 'Structuration financière, mentorat international et mise en relation avec des VCs sectoriels.',
            image: '/images/programs/tech.jpg'
        },
        {
            id: 'masterclass-propriete-intellectuelle',
            title: 'Masterclass : Protections & Brevets ICC',
            category: 'Arts Visuels',
            duration: '1 Mois',
            type: 'Formation',
            status: 'Clôturé',
            description: 'Ateliers sur la protection des œuvres numériques, contrats d\'édition et droits voisins.',
            image: '/images/programs/ip.jpg'
        }
    ];

    // Handlers avec réinitialisation de la page courante
    const handleSearchChange = (query) => {
        setSearchQuery(query);
        setCurrentPage(1);
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    const handleFilterChange = (updater) => {
        if (typeof updater === 'function') {
            const state = updater({ category: selectedCategory, stage: selectedFilter });
            setSelectedFilter(state.stage);
            if (state.category !== selectedCategory) {
                setSelectedCategory(state.category);
            }
        } else if (updater && updater.stage) {
            setSelectedFilter(updater.stage);
        }
        setCurrentPage(1);
    };

    const handleResetAll = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedFilter('all');
        setCurrentPage(1);
    };

    // Filtrage dynamique combiné
    const filteredPrograms = useMemo(() => {
        return mockPrograms.filter((program) => {
            const matchesSearch = searchQuery === '' ||
                program.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                program.description.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCategory = selectedCategory === 'all' ||
                program.category.toLowerCase().includes(selectedCategory.toLowerCase());

            const matchesFilter = selectedFilter === 'all' ||
                program.type.toLowerCase().includes(selectedFilter.toLowerCase()) ||
                program.status.toLowerCase().includes(selectedFilter.toLowerCase());

            return matchesSearch && matchesCategory && matchesFilter;
        });
    }, [searchQuery, selectedCategory, selectedFilter]);

    // Pagination
    const totalPages = Math.ceil(filteredPrograms.length / ITEMS_PER_PAGE) || 1;
    const paginatedPrograms = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredPrograms.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredPrograms, currentPage]);

    return (
        /* Arrière-plan identique slate-100 / slate-950 */
        <div className="bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen space-y-12 pb-20 transition-colors duration-300 font-sans antialiased selection:bg-blue-600 selection:text-white">

            {/* 1. Hero Section */}
            <Hero />

            {/* Conteneur Principal */}
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

                {/* 2. Barre de Recherche & Filtres Rapides */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs"
                >
                    <SearchBar value={searchQuery} onChange={handleSearchChange} />
                    <Filters
                        activeFilters={{ category: selectedCategory, stage: selectedFilter }}
                        onFilterChange={handleFilterChange}
                    />
                </motion.div>

                {/* 3. Catégories */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                >
                    <Categories
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleCategorySelect}
                    />
                </motion.div>

                {/* 4. Grille des Programmes */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`${selectedCategory}-${selectedFilter}-${searchQuery}-${currentPage}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ProgramGrid
                            programs={paginatedPrograms}
                            totalResults={filteredPrograms.length}
                            searchQuery={searchQuery}
                            category={selectedCategory}
                            filter={selectedFilter}
                            onReset={handleResetAll}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* 5. Pagination */}
                {totalPages > 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="pt-4"
                    >
                        <Pagination
                            current={currentPage}
                            totalPages={totalPages}
                            onPageChange={(page) => {
                                setCurrentPage(page);
                                window.scrollTo({ top: 400, behavior: 'smooth' });
                            }}
                        />
                    </motion.div>
                )}
            </div>

            {/* 6. CTA */}
            <CTA />

        </div>
    );
}