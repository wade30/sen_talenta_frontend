import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineUser } from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const VISUELS = ['/img/photos/portfolio-5.jpg', '/img/photos/projet-memoire-vive.jpg'];

export default function FeaturedArticles({ articles = [] }) {
    const reduce = useReducedMotion();
    if (!articles.length) return null;

    const [principal, ...rest] = articles;

    return (
        <section aria-labelledby="a-la-une" className="space-y-9">
            <SectionIntro
                kicker="À la une"
                titreId="a-la-une"
                titre={
                    <>
                        Les dossiers de la{' '}
                        <span className="italic text-[var(--st-terra)]">rédaction</span>.
                    </>
                }
                texte="Enquêtes, guides et analyses longues sur les mutations des industries culturelles africaines."
                action={
                    <Link to="/search" className="link-arrow st-kicker text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                        Toutes les publications
                        <HiOutlineArrowRight size={13} aria-hidden="true" />
                    </Link>
                }
            />

            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.12))}
                className="grid gap-4 lg:grid-cols-12"
            >
                <motion.article
                    variants={riseSoft}
                    className="lg:col-span-7"
                >
                    <Link
                        to={`/news/${principal.id}`}
                        className="group st-lift st-zoom relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 sm:min-h-[32rem] sm:p-9"
                    >
                        <img
                            src={VISUELS[0]}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 size-full object-cover"
                        />
                        <span aria-hidden="true" className="st-veil absolute inset-0" />

                        <div className="relative">
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="st-chip h-7 border-transparent bg-[var(--st-sun)] px-3 text-[11px] text-[#14231c]">
                                    {principal.category}
                                </span>
                                <span className="st-num text-[#fbf6e9]/65">
                                    {principal.date}
                                </span>
                            </div>

                            <h3 className="mt-5 max-w-[22ch] font-display text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--st-on-forest)]">
                                {principal.title}
                            </h3>

                            <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-[#fbf6e9]/75">
                                {principal.excerpt}
                            </p>

                            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-[#fbf6e9]/65">
                                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                                    <HiOutlineUser size={13} aria-hidden="true" />
                                    {principal.author}
                                </span>
                                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                                    <HiOutlineClock size={13} aria-hidden="true" />
                                    {principal.readTime} de lecture
                                </span>
                                <span className="ml-auto flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--st-sun)]">
                                    Lire
                                    <HiOutlineArrowRight size={13} aria-hidden="true" className="st-arrow" />
                                </span>
                            </div>
                        </div>
                    </Link>
                </motion.article>

                <div className="grid gap-4 lg:col-span-5">
                    {rest.map((article, i) => (
                        <motion.article key={article.id} variants={riseSoft} className="h-full">
                            <Link
                                to={`/news/${article.id}`}
                                className="group st-lift flex h-full flex-col overflow-hidden rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)]"
                            >
                                <div className="st-zoom aspect-[16/9] overflow-hidden bg-[var(--st-clay)]">
                                    <img
                                        src={VISUELS[(i + 1) % VISUELS.length]}
                                        alt=""
                                        loading="lazy"
                                        className="size-full object-cover"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="st-kicker text-[var(--st-terra)]">
                                            {article.category}
                                        </span>
                                        <span className="st-num text-[var(--st-muted)]">
                                            {article.date}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 font-display text-[1.3rem] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--st-ink)]">
                                        {article.title}
                                    </h3>

                                    <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--st-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                        <span>{article.author}</span>
                                        <span className="flex items-center gap-2 text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                                            {article.readTime}
                                            <HiOutlineArrowRight size={13} aria-hidden="true" className="st-arrow" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
