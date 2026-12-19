import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineUser } from 'react-icons/hi';

import { paginer } from '../../hooks/useFiltresUrl.js';
import Pagination from './Pagination.jsx';

const FILTRES = {
    music: ['Musique & Droit'],
    cinema: ['Cinéma', 'Cinéma & Vidéo'],
    tech: ['Digital & Tech'],
    gaming: ['Gaming', 'Gaming & VR'],
    ecosystem: ['Écosystème'],
};

const VISUELS = {
    'Musique & Droit': '/img/photos/cours-musique.jpg',
    Cinéma: '/img/photos/cours-cinema.jpg',
    'Digital & Tech': '/img/photos/cours-marketing.jpg',
    Gaming: '/img/photos/projet-afrogame.jpg',
    Écosystème: '/img/photos/banniere-accompagnement.jpg',
};
const VISUEL_DEFAUT = '/img/photos/portfolio-1.jpg';

export default function ArticleGrid({ articles = [], selectedCategory = 'all', requestedPage = 1, onPageChange }) {
    const filtre = FILTRES[selectedCategory];
    const liste = filtre ? articles.filter((a) => filtre.includes(a.category)) : articles;
    const { total, pages, page, resultats } = paginer(liste, requestedPage, 6);

    if (!liste.length) {
        return (
            <section className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] bg-[var(--st-card)] px-6 py-16 text-center">
                <p className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                    Aucun article dans cette rubrique pour l’instant.
                </p>
                <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
                    La rédaction prépare les prochains dossiers. Explorez les autres
                    rubriques en attendant.
                </p>
            </section>
        );
    }

    return (
        <section aria-labelledby="articles-recents" className="space-y-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
                <div className="flex items-center gap-3">
                    <h2
                        id="articles-recents"
                        className="st-kicker text-[var(--st-terra)]"
                    >
                        {filtre ? 'Dans cette rubrique' : 'Publié récemment'}
                    </h2>
                    <span className="st-num text-[var(--st-muted)]">
                        {String(total).padStart(2, '0')}
                    </span>
                </div>
                <span className="st-kicker text-[var(--st-muted)]">
                    Édition 2026
                </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resultats.map((article) => (
                    <article key={article.id} className="talenta-result">
                        <Link
                            to={`/news/${article.id}`}
                            className="group st-lift flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)]"
                        >
                            <div className="st-zoom aspect-[16/10] overflow-hidden bg-[var(--st-clay)]">
                                <img
                                    src={VISUELS[article.category] ?? VISUEL_DEFAUT}
                                    alt=""
                                    loading="lazy"
                                    className="size-full object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="st-kicker text-[var(--st-terra)]">
                                        {article.category}
                                    </span>
                                    <span className="st-num shrink-0 text-[var(--st-muted)]">
                                        {article.date}
                                    </span>
                                </div>

                                <h3 className="mt-3 font-display text-[1.22rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--st-ink)]">
                                    {article.title}
                                </h3>

                                <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    {article.excerpt}
                                </p>

                                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--st-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                                    <span className="flex min-w-0 items-center gap-1.5">
                                        <HiOutlineUser size={12} aria-hidden="true" className="shrink-0 text-[var(--st-terra)]" />
                                        <span className="truncate">{article.author}</span>
                                    </span>
                                    <span className="flex shrink-0 items-center gap-1.5">
                                        <HiOutlineClock size={12} aria-hidden="true" className="text-[var(--st-terra)]" />
                                        {article.readTime}
                                    </span>
                                    <HiOutlineArrowRight
                                        size={14}
                                        aria-hidden="true"
                                        className="st-arrow shrink-0 text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                                    />
                                </div>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
            {pages > 1 && <Pagination currentPage={page} totalPages={pages} onPageChange={onPageChange} />}
        </section>
    );
}
