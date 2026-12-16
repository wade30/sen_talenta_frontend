import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const AVATARS = ['/img/avatars/a3.jpg', '/img/avatars/a2.jpg'];

export default function Mentors({ mentors = [] }) {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="programme-mentors" className="space-y-9">
            <SectionIntro
                kicker="Intervenants"
                titreId="programme-mentors"
                titre={
                    <>
                        Mentors &amp;{' '}
                        <span className="italic text-[var(--st-terra)]">experts</span>.
                    </>
                }
                texte="Exemples de profils de mentors pour ce programme. Portraits d’illustration."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(mentors.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.1))}
                className="grid gap-4 sm:grid-cols-2"
            >
                {mentors.map((mentor, index) => (
                    <motion.article
                        key={index}
                        variants={riseSoft}
                        className="flex items-center gap-5 rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)]"
                    >
                        <div className="size-20 shrink-0 overflow-hidden rounded-full bg-[var(--st-clay)]">
                            <img
                                src={AVATARS[index % AVATARS.length]}
                                alt=""
                                loading="lazy"
                                className="size-full object-cover"
                            />
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em]">
                                {mentor.name}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-snug text-[var(--st-sun)]">
                                {mentor.role}
                            </p>
                            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                Mentor · Promotion 2026
                            </p>
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}
