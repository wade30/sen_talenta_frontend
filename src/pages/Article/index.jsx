import { useParams } from 'react-router-dom';

import Hero from './Hero';
import Content from './Content';
import Author from './Author';
import Gallery from './Gallery';
import RelatedArticles from './RelatedArticles';
import Comments from './Comments';
import Share from './Share';

export default function ArticleDetail() {
    const { id } = useParams();

    // Données fictives d'un article TALENTA
    const articleData = {
        id: id || 'streaming-afrique-droits-auteur-2026',
        title: "L'essor du streaming en Afrique : nouveaux défis pour la protection des droits d'auteur",
        category: "Musique & Droit",
        date: "28 Juillet 2026",
        readTime: "6 min",
        viewsCount: 1420,
        author: {
            name: "Ousmane Sow",
            role: "Expert IP & Droits d'Auteur",
            bio: "Consultant auprès des sociétés de gestion collective et formateur spécialisé en propriété intellectuelle pour les industries créatives.",
            avatar: "O"
        },
        content: `
            <p>L'expansion fulgurante des plateformes de streaming en Afrique de l'Ouest a profondément reconfiguré la chaîne de valeur musicale. Alors que l'accès aux œuvres est désormais instantané, les artistes indépendants font face à un défi majeur : la juste répartition des redevances numériques.</p>

            <h2>1. Le rôle stratégique des Sociétés de Gestion Collective (SGC)</h2>
            <p>Face à la multiplicité des acteurs (Spotify, Apple Music, Boomplay, Audiomack), la traçabilité des écoutes est devenue une priorité. Des initiatives régionales émergent pour automatiser les déclarations et garantir des accords de licence équitables avec les éditeurs.</p>

            <h2>2. Contrats d'édition et distribution digitale</h2>
            <p>Comprendre la distinction entre droits d'auteur, droits voisins et redevances de master est crucial. Les formations dispensées sur TALENTA visent à armer les créateurs face aux clauses léonines fréquemment observées dans les contrats de distribution express.</p>

            <blockquote>
                "La monétisation numérique ne doit pas être un mystère, mais un levier d'autonomie financière pour les créateurs africains."
            </blockquote>
        `,
        gallery: [1, 2],
        related: [
            {
                id: 'cinema-financement-fonds-africains-2026',
                title: 'Cinéma & Coproduction : comment mobiliser les fonds régionaux en 2026',
                category: 'Cinéma',
                date: '22 Juillet 2026',
                readTime: '8 min'
            },
            {
                id: 'ia-creativite-arts-visuels',
                title: 'Intelligence Artificielle et Arts Visuels : menace ou levier d\'innovation ?',
                category: 'Digital & Tech',
                date: '18 Juillet 2026',
                readTime: '5 min'
            }
        ],
        comments: [
            { id: 1, author: 'Kharim Fall', date: '29 Juillet 2026', text: 'Article très éclairant, particulièrement sur la nuance entre master et droits d\'auteur.' },
            { id: 2, author: 'Awa Ndiaye', date: '30 Juillet 2026', text: 'Les SGC doivent accélérer la digitalisation de leurs registres pour suivre le rythme des streams.' }
        ]
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-16 pb-20">
            {/* 1. Hero / En-tête */}
            <Hero article={articleData} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Colonne Principale */}
                    <main className="lg:col-span-2 space-y-12">
                        <Content htmlContent={articleData.content} />
                        <Gallery photos={articleData.gallery} />
                        <Author author={articleData.author} />
                        <Comments comments={articleData.comments} />
                    </main>

                    {/* Sidebar / Partage & Articles Similaires */}
                    <aside className="space-y-8 lg:sticky lg:top-8 h-fit">
                        <Share title={articleData.title} url={window.location.href} />
                        <RelatedArticles list={articleData.related} />
                    </aside>
                </div>
            </div>
        </div>
    );
}