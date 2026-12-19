import PageHeader from '../../components/v3/PageHeader.jsx';
import { useFiltresUrl } from '../../hooks/useFiltresUrl.js';
import SearchBar from './SearchBar';
import Filters from './Filters';
import Results from './Results';
import Suggestions from './Suggestions';
import EmptyState from './EmptyState';

export default function Search() {
    const { valeurs: { q: query, type: activeFilter }, maj, reinitialiser } = useFiltresUrl({ q: '', type: 'all' });

    // Base de données simulée pour la recherche globale
    const allResults = [
        {
            id: 'c1',
            type: 'course',
            typeLabel: 'Formation',
            title: 'Masterclass : Pitcher son film aux fonds internationaux',
            category: 'Cinéma',
            description: 'Apprenez à structurer votre dossier artistique et à convaincre les coproducteurs lors des marchés du film.',
            link: '/training',
        },
        {
            id: 'e1',
            type: 'event',
            typeLabel: 'Événement',
            title: 'Dakar Music Business Forum 2026',
            category: 'Musique',
            description: 'Le rendez-vous incontournable des acteurs majeurs de l\'industrie musicale africaine.',
            link: '/events/dakar-music-forum-2026',
        },
        {
            id: 'n1',
            type: 'news',
            typeLabel: 'Article',
            title: 'L\'essor du streaming en Afrique : nouveaux défis pour la protection des droits d\'auteur',
            category: 'Musique & Droit',
            description: 'Analyse des mécanismes de répartition des redevances numériques et de la protection des artistes.',
            link: '/news/streaming-afrique-droits-auteur-2026',
        },
        {
            id: 'm1',
            type: 'member',
            typeLabel: 'Membre',
            title: 'Samba Diallo',
            category: 'Réalisateur & Producteur',
            description: 'Basé à Dakar, Sénégal. Spécialisé dans le cinéma documentaire et la fiction.',
            link: '/community',
        },
    ];

    // Filtrage des résultats selon la requête et le type sélectionné
    const terme = query.trim().toLowerCase();
    const filteredResults = allResults.filter((item) => {
        const matchesQuery =
            terme === '' ||
            item.title.toLowerCase().includes(terme) ||
            item.description.toLowerCase().includes(terme) ||
            item.category.toLowerCase().includes(terme);

        const matchesType = activeFilter === 'all' || item.type === activeFilter;

        return matchesQuery && matchesType;
    });

    const counts = allResults.reduce(
        (acc, item) => {
            acc[item.type] = (acc[item.type] ?? 0) + 1;
            return acc;
        },
        { all: allResults.length },
    );

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <PageHeader
                titre="Rechercher sur TALENTA"
                texte="Recherchez par titre, par nom ou par mot-clé dans les formations, les événements, les articles et les profils."
                fil={[{ label: 'Recherche' }]}
            />

            <div className="st-shell mt-8 sm:mt-10">
                <div className="rounded-[var(--st-radius)] bg-[var(--st-forest)] p-5 text-[var(--st-on-forest)] sm:p-7">
                    <SearchBar query={query} onQueryChange={(q) => maj({ q })} />
                    <Suggestions onSelectSuggestion={(q) => maj({ q, type: 'all' })} />
                </div>
            </div>

            <div className="st-shell mt-8 space-y-7 sm:mt-9">
                <Filters
                    activeFilter={activeFilter}
                    onFilterChange={(type) => maj({ type })}
                    counts={counts}
                />

                {filteredResults.length > 0 ? (
                    <Results results={filteredResults} query={query} />
                ) : (
                    <EmptyState
                        query={query}
                        onReset={reinitialiser}
                    />
                )}
            </div>
        </div>
    );
}
