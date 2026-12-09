import { useState } from 'react';
import Hero from './Hero';
import Categories from './Categories';
import FeaturedArticles from './FeaturedArticles';
import ArticleGrid from './ArticleGrid';
import Pagination from './Pagination';
import Newsletter from './Newsletter';

export default function News() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);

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
                image: '/images/news/streaming-law.jpg',
                excerpt: 'Analyse des mécanismes de répartition des redevances numériques et des initiatives pour protéger les artistes indépendants.'
            },
            {
                id: 'cinema-financement-fonds-africains-2026',
                title: 'Cinéma & Coproduction : comment mobiliser les fonds régionaux en 2026',
                category: 'Cinéma',
                date: '22 Juillet 2026',
                readTime: '8 min',
                author: 'Fatou Kiné',
                image: '/images/news/cinema-funding.jpg',
                excerpt: 'Guide pratique sur les critères d\'éligibilité des nouveaux guichets d\'aide à la production audiovisuelle.'
            }
        ],
        grid: [
            {
                id: 'ia-creativite-arts-visuels',
                title: 'Intelligence Artificielle et Arts Visuels : menace ou levier d\'innovation ?',
                category: 'Digital & Tech',
                date: '18 Juillet 2026',
                readTime: '5 min',
                author: 'Awa Ndoye',
                excerpt: 'Regards croisés entre designers, juristes et développeurs EdTech sur l\'impact des outils génératifs.'
            },
            {
                id: 'communaute-talenta-bilan-mid-2026',
                title: 'TALENTA franchit le cap des 2 500 membres actifs au sein du réseau',
                category: 'Écosystème',
                date: '10 Juillet 2026',
                readTime: '4 min',
                author: 'Équipe TALENTA',
                excerpt: 'Retour sur les projets financés, les formations dispensées et les temps forts du premier semestre.'
            },
            {
                id: 'jeux-video-afrique-de-l-ouest',
                title: 'Industrie du Jeu Vidéo en Afrique : un marché en pleine structuration',
                category: 'Gaming',
                date: '02 Juillet 2026',
                readTime: '7 min',
                author: 'Mamadou Diallo',
                excerpt: 'Focus sur les studios émergents et les opportunités de monétisation à destination des créateurs locaux.'
            }
        ]
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-12 pb-16">
            {/* 1. Hero Section */}
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* 2. Filtres par Catégorie */}
                <Categories
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleCategorySelect}
                />

                {/* 3. Articles à la une (Uniquement si pas de filtre spécifique) */}
                {selectedCategory === 'all' && (
                    <FeaturedArticles articles={mockArticles.featured} />
                )}

                {/* 4. Grille Principale des Articles */}
                <ArticleGrid
                    articles={mockArticles.grid}
                    selectedCategory={selectedCategory}
                />

                {/* 5. Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={4}
                    onPageChange={(page) => setCurrentPage(page)}
                />

                {/* 6. Newsletter / Inscription */}
                <Newsletter />
            </div>
        </div>
    );
}