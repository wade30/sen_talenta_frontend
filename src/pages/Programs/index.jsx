import { useMemo, useState } from 'react';

import Hero from './Hero';
import SearchBar from './SearchBar';
import Filters from './Filters';
import Categories from './Categories';
import ProgramGrid from './ProgramGrid';
import Pagination from './Pagination';
import CTA from './CTA';

const ITEMS_PER_PAGE = 6;

// Jeux de données des programmes d'incubation/formation
const MOCK_PROGRAMS = [
        {
            id: 'incubation-musique-2026',
            title: 'Programme d’Incubation Music Business',
            category: 'Musique & Audio',
            duration: '6 Mois',
            type: 'Accompagnement',
            status: 'Ouvert',
            description:
                'Coaching intensif sur le droit d’auteur, le publishing et la structuration juridique de labels.',
            image: '/img/photos/cours-musique.jpg',
        },
        {
            id: 'bootcamp-cinema-audiovisuel',
            title: 'Bootcamp Production Audiovisuelle',
            category: 'Cinéma & Vidéo',
            duration: '3 Mois',
            type: 'Formation',
            status: 'En cours',
            description:
                'Formation pratique à la gestion de budget de tournage et à la recherche de coproducteurs.',
            image: '/img/photos/projet-racines.jpg',
        },
        {
            id: 'labellisation-mode-textile',
            title: 'Labellisation & Export Style & Fashion',
            category: 'Mode & Design',
            duration: '4 Mois',
            type: 'Labellisation',
            status: 'Ouvert',
            description:
                'Accompagnement à la mise aux normes internationales et accès aux salons d’export textile.',
            image: '/img/photos/cours-mode.jpg',
        },
        {
            id: 'acceleration-tech-creatives',
            title: 'TALENTA Acceleration Creative Tech',
            category: 'Jeux Vidéo & Tech',
            duration: '6 Mois',
            type: 'Accompagnement',
            status: 'Ouvert',
            description:
                'Structuration financière, mentorat international et mise en relation avec des VCs sectoriels.',
            image: '/img/photos/projet-afrogame.jpg',
        },
        {
            id: 'masterclass-propriete-intellectuelle',
            title: 'Masterclass : Protections & Brevets ICC',
            category: 'Arts Visuels',
            duration: '1 Mois',
            type: 'Formation',
            status: 'Clôturé',
            description:
                'Ateliers sur la protection des œuvres numériques, contrats d’édition et droits voisins.',
            image: '/img/photos/cours-arts.jpg',
        },
    ];

export default function Programs() {
    // États de filtrage, recherche et pagination
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);

    // Handlers avec réinitialisation de la page courante
    const handleSearchChange = (query) => {
        setSearchQuery(query);
        setCurrentPage(1);
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    const handleFilterChange = (statut) => {
        setSelectedFilter(statut);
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
        const recherche = searchQuery.trim().toLowerCase();

        return MOCK_PROGRAMS.filter((program) => {
            const matchesSearch =
                recherche === '' ||
                program.title.toLowerCase().includes(recherche) ||
                program.description.toLowerCase().includes(recherche) ||
                program.category.toLowerCase().includes(recherche);

            const matchesCategory =
                selectedCategory === 'all' || program.category === selectedCategory;

            const matchesFilter =
                selectedFilter === 'all' || program.status === selectedFilter;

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
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            {/* 1. Chapô */}
            <Hero />

            <div className="st-shell space-y-5 sm:space-y-7">
                {/* 2. Recherche + statut */}
                <div className="talenta-filter-panel space-y-4">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="w-full lg:max-w-md">
                            <SearchBar value={searchQuery} onChange={handleSearchChange} placeholder="Un programme, un métier…" />
                        </div>

                        <Filters
                            selectedFilter={selectedFilter}
                            onFilterChange={handleFilterChange}
                        />
                    </div>

                    <Categories
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleCategorySelect}
                    />
                </div>

                {/* 4. Grille */}
                <ProgramGrid
                    programs={paginatedPrograms}
                    totalResults={filteredPrograms.length}
                    onReset={handleResetAll}
                />

                {/* 5. Pagination */}
                <Pagination
                    current={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                />

                {/* 6. Appel mentorat */}
                <CTA />
            </div>
        </div>
    );
}
