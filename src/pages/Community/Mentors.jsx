// Mentors.jsx
import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const AVATARS = ['/img/avatars/a2.jpg', '/img/avatars/a5.jpg'];

export function Mentors({ list = [] }) {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="communaute-mentors" className="space-y-8">
            <SectionIntro
                kicker="Accompagnement"
                titreId="communaute-mentors"
                titre={
                    <>
                        Mentors &amp;{' '}
                        <span className="italic text-[var(--st-terra)]">experts</span>.
                    </>
                }
                texte="Exemples de profils de mentors. Portraits d’illustration."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.09))}
                className="grid gap-4 sm:grid-cols-2"
            >
                {list.map((mentor, i) => (
                    <motion.article
                        key={mentor.id}
                        variants={riseSoft}
                        className="flex items-start gap-5 rounded-[1.5rem] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)]"
                    >
                        <div className="size-16 shrink-0 overflow-hidden rounded-full bg-[var(--st-bg)]">
                            <img
                                src={AVATARS[i % AVATARS.length]}
                                alt=""
                                loading="lazy"
                                className="size-full object-cover"
                            />
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em]">
                                {mentor.name}
                            </h3>
                            <p className="mt-1.5 text-[12.5px] leading-snug text-[var(--st-sun)]">
                                {mentor.specialty}
                            </p>
                            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                {mentor.experience}
                            </p>
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}

export default Mentors;
