import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
    HiOutlineCalendar,
    HiOutlineClock,
    HiOutlineEye,
    HiOutlineUser,
} from 'react-icons/hi';

import { rise, riseSoft } from '../../components/v3/motion.js';

/**
 * Ouverture d'article : rubrique, titre éditorial, signature, puis la
 * photographie pleine largeur. Pas de hero centré : on reste dans la maison.
 */
export default function Hero({ article }) {
    const reduce = useReducedMotion();

    return (
        <header className="st-shell pt-7">
            <nav aria-label="Fil d’Ariane">
                <ol className="flex flex-wrap items-center gap-2 border-b border-[var(--st-line)] pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                    <li>
                        <Link to="/" className="transition-colors hover:text-[var(--st-terra)]">
                            Accueil
                        </Link>
                    </li>
                    <li className="flex items-center gap-2">
                        <span aria-hidden="true" className="opacity-40">/</span>
                        <Link to="/news" className="transition-colors hover:text-[var(--st-terra)]">
                            Actualités
                        </Link>
                    </li>
                    <li className="flex items-center gap-2">
                        <span aria-hidden="true" className="opacity-40">/</span>
                        <span aria-current="page">{article.category}</span>
                    </li>
                </ol>
            </nav>

            <motion.div
                initial={reduce ? false : 'hidden'}
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.09 } } }}
                className="max-w-4xl pt-9 sm:pt-11"
            >
                <motion.p
                    variants={riseSoft}
                    className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]"
                >
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                    {article.category}
                </motion.p>

                <motion.h1
                    variants={rise}
                    className="mt-5 font-display text-[clamp(2.3rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--st-ink)]"
                >
                    {article.title}
                </motion.h1>

                <motion.div
                    variants={riseSoft}
                    className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--st-line)] pt-5"
                >
                    <span className="flex items-center gap-2 text-[13px] font-semibold text-[var(--st-ink)]">
                        <span className="grid size-8 place-items-center rounded-full bg-[var(--st-clay)] font-display text-[13px] font-bold text-[var(--st-terra)]">
                            {article.author.avatar}
                        </span>
                        {article.author.name}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                        <HiOutlineCalendar size={14} aria-hidden="true" className="text-[var(--st-terra)]" />
                        {article.date}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                        <HiOutlineClock size={14} aria-hidden="true" className="text-[var(--st-terra)]" />
                        {article.readTime}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                        <HiOutlineEye size={14} aria-hidden="true" className="text-[var(--st-terra)]" />
                        {article.viewsCount} vues
                    </span>
                    <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)] sm:flex">
                        <HiOutlineUser size={14} aria-hidden="true" />
                        {article.author.role}
                    </span>
                </motion.div>
            </motion.div>

            <motion.figure
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-clay)]"
            >
                <div className="aspect-[16/10] sm:aspect-[16/7]">
                    <img
                        src="/img/photos/portfolio-5.jpg"
                        alt="Atelier de création — illustration de la rédaction"
                        className="size-full object-cover"
                    />
                </div>
            </motion.figure>
        </header>
    );
}
