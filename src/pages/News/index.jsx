import { useFiltresUrl } from '../../hooks/useFiltresUrl.js';

import Hero from './Hero';
import Categories from './Categories';
import FeaturedArticles from './FeaturedArticles';
import ArticleGrid from './ArticleGrid';
import Newsletter from './Newsletter';

export default function News() {
    const { valeurs: { category: selectedCategory, page }, maj } = useFiltresUrl({ category: 'all' });

    // Données de démonstration pour les actualités TALENTA
    const mockArticles = {
        featured: [
            {
                id: 'streaming-afrique-droits-auteur-2026',
                title: 'L\'essor du streaming en Afrique : nouveaux défis pour la protection des droits d\'auteur',
                category: 'Musique & Droit',
                date: '28 Juillet 2026',
                readTime: '6 min',
                author: 'Ousmane Sow',
                image: '/img/photos/img8.jpeg',
                excerpt: 'Analyse des mécanismes de répartition des redevances numériques et des initiatives pour protéger les artistes indépendants.',
            },
            {
                id: 'cinema-financement-fonds-africains-2026',
                title: 'Cinéma & Coproduction : comment mobiliser les fonds régionaux en 2026',
                category: 'Cinéma',
                date: '22 Juillet 2026',
                readTime: '8 min',
                author: 'Fatou Kiné',
                image: '/img/photos/projet-racines.jpg',
                excerpt: 'Guide pratique sur les critères d\'éligibilité des nouveaux guichets d\'aide à la production audiovisuelle.',
            },
        ],
        grid: [
            {
                id: 'ia-creativite-arts-visuels',
                title: 'Intelligence Artificielle et Arts Visuels : menace ou levier d\'innovation ?',
                category: 'Digital & Tech',
                date: '18 Juillet 2026',
                readTime: '5 min',
                author: 'Awa Ndoye',
                excerpt: 'Regards croisés entre designers, juristes et développeurs EdTech sur l\'impact des outils génératifs.',
            },
            {
                id: 'communaute-talenta-bilan-mid-2026',
                title: 'TALENTA franchit le cap des 2 500 membres actifs au sein du réseau',
                category: 'Écosystème',
                date: '10 Juillet 2026',
                readTime: '4 min',
                author: 'Équipe TALENTA',
                excerpt: 'Retour sur les projets financés, les formations dispensées et les temps forts du premier semestre.',
            },
            {
                id: 'jeux-video-afrique-de-l-ouest',
                title: 'Industrie du Jeu Vidéo en Afrique : un marché en pleine structuration',
                category: 'Gaming',
                date: '02 Juillet 2026',
                readTime: '7 min',
                author: 'Mamadou Diallo',
                excerpt: 'Focus sur les studios émergents et les opportunités de monétisation à destination des créateurs locaux.',
            },
        ],
    };

    const tousLesArticles = [...mockArticles.featured, ...mockArticles.grid];
    const articlesAffiches =
        selectedCategory === 'all' ? mockArticles.grid : tousLesArticles;

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <Hero total={tousLesArticles.length} />

            <div className="st-shell mt-10 space-y-12 sm:mt-12 sm:space-y-14">
                <div className="flex flex-col gap-4 border-t border-[var(--st-line)] pt-6 lg:flex-row lg:items-center lg:justify-between">
                    <p className="st-kicker shrink-0 text-[var(--st-muted)]">
                        Filtrer par rubrique
                    </p>
                    <Categories
                        selectedCategory={selectedCategory}
                        onSelectCategory={(category) => maj({ category })}
                    />
                </div>

                {selectedCategory === 'all' && (
                    <FeaturedArticles articles={mockArticles.featured} />
                )}

                <ArticleGrid
                    articles={articlesAffiches}
                    selectedCategory={selectedCategory}
                    requestedPage={page}
                    onPageChange={(page) => maj({ page })}
                />

                <Newsletter />
            </div>
        </div>
    );
}
