import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export default function Curriculum({ modules = [] }) {
    const reduce = useReducedMotion();

    return (
        <section id="pedagogie" aria-labelledby="programme-curriculum" className="scroll-mt-24 space-y-8">
            <SectionIntro
                kicker="Parcours pédagogique"
                titreId="programme-curriculum"
                titre={
                    <>
                        Trois modules, six{' '}
                        <span className="italic text-[var(--st-terra)]">mois</span>.
                    </>
                }
                texte="Chaque module se termine par un livrable évalué par le comité pédagogique."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(modules.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.ol
                {...(reduce ? {} : revealGroup(0, 0.09))}
                className="space-y-3"
            >
                {modules.map((m, index) => (
                    <motion.li
                        key={index}
                        variants={riseSoft}
                        className="group st-lift grid gap-3 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-6 sm:p-6"
                    >
                        <span className="font-display text-[1.9rem] font-bold leading-none tracking-[-0.04em] text-[var(--st-clay)] dark:text-white/15">
                            {String(index + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0">
                            <span className="st-kicker text-[var(--st-terra)]">{m.module}</span>
                            <h3 className="mt-1.5 font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                                {m.title}
                            </h3>
                        </div>

                        <span className="w-fit rounded-full border border-[var(--st-line)] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--st-muted)] sm:justify-self-end">
                            {m.duration}
                        </span>
                    </motion.li>
                ))}
            </motion.ol>
        </section>
    );
}
