import { useState } from 'react';
import SearchBar from './SearchBar';
import Filters from './Filters';
import Results from './Results';
import Suggestions from './Suggestions';
import EmptyState from './EmptyState';

export default function Search() {
    const [query, setQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    // Base de données simulée pour la recherche globale
    const allResults = [
        {
            id: 'c1',
            type: 'course',
            typeLabel: 'Formation',
            title: 'Masterclass : Pitcher son film aux fonds internationaux',
            category: 'Cinéma',
            description: 'Apprenez à structurer votre dossier artistique et à convaincre les coproducteurs lors des marchés du film.',
            link: '/event/masterclass-financement-cinema-2026'
        },
        {
            id: 'e1',
            type: 'event',
            typeLabel: 'Événement',
            title: 'Dakar Music Business Forum 2026',
            category: 'Musique',
            description: 'Le rendez-vous incontournable des acteurs majeurs de l\'industrie musicale africaine.',
            link: '/event/dakar-music-forum-2026'
        },
        {
            id: 'n1',
            type: 'news',
            typeLabel: 'Article',
            title: 'L\'essor du streaming en Afrique : nouveaux défis pour la protection des droits d\'auteur',
            category: 'Musique & Droit',
            description: 'Analyse des mécanismes de répartition des redevances numériques et de la protection des artistes.',
            link: '/news/streaming-afrique-droits-auteur-2026'
        },
        {
            id: 'm1',
            type: 'member',
            typeLabel: 'Membre',
            title: 'Samba Diallo',
            category: 'Réalisateur & Producteur',
            description: 'Basé à Dakar, Sénégal. Spécialisé dans le cinéma documentaire et la fiction.',
            link: '/community'
        }
    ];

    // Filtrage des résultats selon la requête et le type sélectionné
    const filteredResults = allResults.filter((item) => {
        const matchesQuery = query.trim() === '' ||
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase());

        const matchesType = activeFilter === 'all' || item.type === activeFilter;

        return matchesQuery && matchesType;
    });

    const handleSelectSuggestion = (term) => {
        setQuery(term);
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-10 pb-20 pt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* 1. Barre de recherche principale */}
                <div className="max-w-3xl mx-auto space-y-4">
                    <SearchBar query={query} onQueryChange={setQuery} />
                    <Suggestions onSelectSuggestion={handleSelectSuggestion} />
                </div>

                {/* 2. Filtres par type de contenu */}
                <Filters activeFilter={activeFilter} onFilterChange={setActiveFilter} />

                {/* 3. Zone de Résultats ou Écran Vide */}
                {filteredResults.length > 0 ? (
                    <Results results={filteredResults} query={query} />
                ) : (
                    <EmptyState query={query} onReset={() => { setQuery(''); setActiveFilter('all'); }} />
                )}
            </div>
        </div>
    );
}