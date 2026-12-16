// Members.jsx
import { HiOutlineArrowRight, HiOutlineLocationMarker } from 'react-icons/hi';
import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const AVATARS = ['/img/avatars/a2.jpg', '/img/avatars/a3.jpg', '/img/avatars/a4.jpg'];

export function Members({ list = [] }) {
    const reduce = useReducedMotion();

    return (
        <section id="annuaire" aria-labelledby="communaute-membres" className="scroll-mt-24 space-y-9">
            <SectionIntro
                kicker="Annuaire"
                titreId="communaute-membres"
                titre={
                    <>
                        Membres à la{' '}
                        <span className="italic text-[var(--st-terra)]">une</span>.
                    </>
                }
                texte="Exemples de profils créatifs par discipline et par ville. Portraits d’illustration."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.08))}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
                {list.map((m, i) => (
                    <motion.article
                        key={m.id}
                        variants={riseSoft}
                        className="group st-lift overflow-hidden rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)]"
                    >
                        <div className="flex justify-center bg-[var(--st-clay)] py-8">
                            <div className="size-28 overflow-hidden rounded-full bg-[var(--st-bg)]">
                                <img
                                    src={AVATARS[i % AVATARS.length]}
                                    alt=""
                                    loading="lazy"
                                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        <div className="p-5">
                            <span className="st-kicker text-[var(--st-terra)]">{m.category}</span>

                            <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                                {m.name}
                            </h3>
                            <p className="mt-1 text-[13px] leading-snug text-[var(--st-muted)]">
                                {m.role}
                            </p>

                            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--st-line)] pt-3.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                                <span className="flex min-w-0 items-center gap-1.5">
                                    <HiOutlineLocationMarker
                                        size={12}
                                        aria-hidden="true"
                                        className="shrink-0 text-[var(--st-terra)]"
                                    />
                                    <span className="truncate">{m.location}</span>
                                </span>
                                <HiOutlineArrowRight
                                    size={13}
                                    aria-hidden="true"
                                    className="st-arrow shrink-0 text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                                />
                            </div>
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}

export default Members;
