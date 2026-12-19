import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export function StrategicPartners({ list = [] }) {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="partenaires-strategiques" className="space-y-9">
            <SectionIntro
                kicker="Co-développement"
                titreId="partenaires-strategiques"
                titre={
                    <>
                        Partenaires{' '}
                        <span className="italic text-[var(--st-terra)]">stratégiques</span>.
                    </>
                }
                texte="Structures majeures co-développant les programmes et la diffusion des œuvres de la plateforme."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            {list.length > 0 ? (
                <motion.div
                    {...(reduce ? {} : revealGroup(0, 0.1))}
                    className="grid gap-4 md:grid-cols-2"
                >
                    {list.map((item, i) => (
                        <motion.article
                            key={item.id}
                            variants={riseSoft}
                            className="group st-lift relative flex flex-col overflow-hidden rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6 sm:p-8"
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-10 -top-10 font-display text-[8rem] font-bold leading-none text-[var(--st-clay)]"
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>

                            <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-[var(--st-clay)] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                                {item.role}
                            </span>

                            <h3 className="relative mt-5 font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--st-ink)]">
                                {item.name}
                            </h3>

                            <p className="relative mt-3 max-w-[46ch] text-[13px] leading-relaxed text-[var(--st-muted)]">
                                {item.description}
                            </p>
                        </motion.article>
                    ))}
                </motion.div>
            ) : (
                <p className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] px-6 py-12 text-center text-[13px] text-[var(--st-muted)]">
                    Aucun partenaire stratégique répertorié pour le moment.
                </p>
            )}
        </section>
    );
}

export default StrategicPartners;
