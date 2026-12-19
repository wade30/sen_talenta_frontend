import { useMemo } from 'react';

import SearchBar from './SearchBar';
import Filters from './Filters';
import Sort from './Sort';
import Grid from './Grid';
import Pagination from './Pagination';
import PageHeader from '../../components/v3/PageHeader.jsx';
import { paginer, useFiltresUrl } from '../../hooks/useFiltresUrl.js';

const TALENTS = [
    {
        id: 't1',
        title: 'Malick Fall',
        promoter: 'Directeur Artistique & Designer',
        category: 'Audiovisuel',
        location: 'Dakar, Sénégal',
        description: 'Expert en branding visuel, direction artistique et design de marque.',
        status: 'Disponible',
        popularity: 95,
        skills: ['Branding', 'UI/UX', 'Design de marque']
    },
    {
        id: 't2',
        title: 'Selma Camara',
        promoter: 'Réalisatrice & Scénariste',
        category: 'Musique',
        location: 'Saint-Louis, Sénégal',
        description: 'Spécialiste du documentaire, du montage et de la mise en scène.',
        status: 'En projet',
        popularity: 88,
        skills: ['Réalisation', 'Scénario', 'Montage']
    },
    {
        id: 't3',
        title: 'Khadim Ndiaye',
        promoter: 'Producteur de Musique',
        category: 'Mode & Design',
        location: 'Thiès, Sénégal',
        description: 'Créateur de sonorités hybrides, mixage et production musicale.',
        status: 'Disponible',
        popularity: 92,
        skills: ['Mixage', 'Production', 'Sound design']
    },
    {
        id: 't4',
        title: 'Aïda Bâ',
        promoter: 'Styliste & Modéliste 3D',
        category: 'Mode & Design',
        location: 'Ziguinchor, Sénégal',
        description: 'Designer textile et modéliste 3D pour des collections culturelles.',
        status: 'Disponible',
        popularity: 90,
        skills: ['Stylisme', '3D', 'Textile']
    },
];

const CORRESPONDANCES = {
    design: 'Mode & Design',
    audiovisuel: 'Audiovisuel',
    musique: 'Musique',
};

// Les pastilles de filtre utilisent des identifiants courts : on les relie ici
// aux libellés réellement portés par l'annuaire.

export default function Talents() {
    const { valeurs, maj, reinitialiser, actifs } = useFiltresUrl({ q: '', category: 'all', sort: 'popular' });
    const { q: search, category, sort } = valeurs;

    // Logique de filtrage et de tri dynamique
    const filteredTalents = useMemo(() => {
        return TALENTS
            .filter((talent) => {
                const recherche = search.trim().toLowerCase();

                const matchesSearch =
                    !recherche ||
                    [
                        talent.title,
                        talent.promoter,
                        talent.description,
                        talent.location,
                        ...(talent.skills || []),
                    ]
                        .filter(Boolean)
                        .join(' ')
                        .toLowerCase()
                        .includes(recherche);

                let matchesCategory = true;

                if (category && category !== 'all') {
                    if (category === 'dispo') {
                        matchesCategory = talent.status === 'Disponible';
                    } else {
                        matchesCategory =
                            talent.category === CORRESPONDANCES[category];
                    }
                }

                return matchesSearch && matchesCategory;
            })
            .sort((a, b) => {
                if (sort === 'popular') return b.popularity - a.popularity;
                if (sort === 'recent') return String(b.id).localeCompare(String(a.id));
                return 0;
            });
    }, [search, category, sort]);
    const { total, pages, page, resultats } = paginer(filteredTalents, valeurs.page, 8);

    return (
        <div className="st-page pb-24">
            <PageHeader
                titre="Annuaire des talents"
                texte="Explorez les profils de démonstration par métier, par secteur ou par ville. Les portraits sont illustratifs."
                fil={[{ label: 'Talents' }]}
            />

            <div className="st-shell pt-10">
                <div className="rounded-[1.75rem] border border-[var(--st-line)] bg-[var(--st-card)] p-4 sm:p-6">
                    <SearchBar value={search} onChange={(q) => maj({ q })} />

                    <div className="mt-5 flex flex-col gap-4 border-t border-[var(--st-line)] pt-5 lg:flex-row lg:items-center lg:justify-between">
                        <Filters selectedCategory={category} onSelectCategory={(category) => maj({ category })} />
                        <Sort value={sort} onChange={(sort) => maj({ sort })} />
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--st-line)] pb-4">
                    <p className="text-[13px] text-[var(--st-muted)]" aria-live="polite">
                        {total} talent{total > 1 ? 's' : ''} trouvé{total > 1 ? 's' : ''}
                    </p>
                    {actifs > 0 && (
                        <button
                            type="button"
                            onClick={reinitialiser}
                            className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-terra)] hover:underline"
                        >
                            Réinitialiser
                        </button>
                    )}
                </div>

                <div className="mt-6">
                    <Grid talents={resultats} onReset={reinitialiser} />
                </div>

                {pages > 1 && (
                    <div className="mt-10">
                        <Pagination
                            current={page}
                            totalPages={pages}
                            onPageChange={(page) => maj({ page })}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
