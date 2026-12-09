import { useState } from 'react';

import SearchBar from './SearchBar';
import Filters from './Filters';
import Categories from './Categories';
import Results from './Results';
import Pagination from './Pagination';

export default function Discover() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilters, setActiveFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <main className="w-full min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 antialiased">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* En-tête de recherche et barre d'exploration textuelle */}
                <div className="text-center max-w-2xl mx-auto space-y-4">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
                        Explorer l'Écosystème
                    </h1>
                    <p className="text-slate-500 font-medium text-sm sm:text-base">
                        Trouvez des projets à financer, des talents à recruter ou des programmes à rejoindre.
                    </p>
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>

                {/* Grille d'affichage hybride Filtres + Résultats */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-6">
                    {/* Colonne latérale de filtrage facetté */}
                    <aside className="lg:col-span-1">
                        <Filters activeFilters={activeFilters} onFilterChange={setActiveFilters} />
                    </aside>

                    {/* Zone d'affichage des résultats segmentée ou globale */}
                    <div className="lg:col-span-3 space-y-8">
                        <Categories />
                        <Results query={searchQuery} filters={activeFilters} page={currentPage} />
                        <Pagination current={currentPage} onPageChange={setCurrentPage} />
                    </div>
                </div>

            </div>
        </main>
    );
}