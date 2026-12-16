import { motion, useReducedMotion } from 'framer-motion';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

/**
 * Gabarit commun des pages d'erreur V3 : code en arche, titre Fraunces,
 * texte et actions. Autonome (hors PublicLayout), donc porte son propre fond.
 */
export default function ErrorPage({ code, kicker, titre, texte, actions }) {
    const reduce = useReducedMotion();

    return (
        <main className="st-page talenta-tisse flex min-h-screen items-center px-4 py-16 sm:px-6">
            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.08))}
                className="st-shell grid w-full items-center gap-10 py-10 lg:grid-cols-12 lg:gap-14"
            >
                <div className="lg:col-span-7">
                    <motion.p
                        variants={riseSoft}
                        className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]"
                    >
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                        {kicker}
                    </motion.p>

                    <motion.h1
                        variants={riseSoft}
                        className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[var(--st-ink)]"
                    >
                        {titre}
                    </motion.h1>

                    <motion.p
                        variants={riseSoft}
                        className="mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--st-muted)]"
                    >
                        {texte}
                    </motion.p>

                    <motion.div
                        variants={riseSoft}
                        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                    >
                        {actions}
                    </motion.div>
                </div>

                <motion.div
                    variants={riseSoft}
                    aria-hidden="true"
                    className="relative order-first lg:order-last lg:col-span-5 lg:max-w-[22rem] lg:justify-self-end"
                >
                    <div className="st-arch talenta-tisse talenta-tisse--foret relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[var(--st-forest)] sm:aspect-[4/3] lg:aspect-[4/5]">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-12 -bottom-16 size-64 rounded-full border border-white/10"
                        />
                        <span className="relative font-mono text-[clamp(4rem,9vw,6.5rem)] font-bold leading-none tracking-[-0.06em] text-[var(--st-sun)]">
                            {code}
                        </span>
                    </div>
                    <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                        SEN TALENTA · {code}
                    </p>
                </motion.div>
            </motion.div>
        </main>
    );
}
