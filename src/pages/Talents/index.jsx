import { useState, useMemo } from 'react';
import SearchBar from './SearchBar';
import Filters from './Filters';
import Sort from './Sort';
import Grid from './Grid';
import Pagination from './Pagination';

export default function Talents() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('popular');
    const [page, setPage] = useState(1);

    const mockTalents = [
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

    // Logique de filtrage et de tri dynamique
    const filteredTalents = useMemo(() => {
        return mockTalents
            .filter((talent) => {
                const matchesSearch =
                    talent.title.toLowerCase().includes(search.toLowerCase()) ||
                    talent.promoter.toLowerCase().includes(search.toLowerCase()) ||
                    talent.description.toLowerCase().includes(search.toLowerCase());

                const matchesCategory = category === 'all' || !category || talent.category === category;

                return matchesSearch && matchesCategory;
            })
            .sort((a, b) => {
                if (sort === 'popular') return b.popularity - a.popularity;
                if (sort === 'recent') return b.id - a.id;
                return 0;
            });
    }, [search, category, sort]);

    const handleReset = () => {
        setSearch('');
        setCategory('all');
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

                {/* En-tête */}
                <div className="space-y-2">
                    <span className="text-[11px] font-bold tracking-wide text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-md">
                        Réseau
                    </span>
                    <h1 className="text-2xl sm:text-4xl font-bold ">Annuaire des Talents ICC</h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                        Découvrez et contactez les experts et artistes du secteur créatif.
                    </p>
                </div>

                {/* Barre d'outils (Recherche, Filtres & Tri) */}
                <div className="space-y-4 bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
                    <SearchBar value={search} onChange={setSearch} />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                        <Filters selectedCategory={category} onSelectCategory={setCategory} />
                        <Sort value={sort} onChange={setSort} />
                    </div>
                </div>

                {/* Grille des résultats */}
                <Grid projects={filteredTalents} onReset={handleReset} />

                {/* Pagination */}
                {filteredTalents.length > 0 && (
                    <Pagination current={page} totalPages={3} onPageChange={setPage} />
                )}

            </div>
        </div>
    );
}