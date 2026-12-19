import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export default function Requirements({ list = [] }) {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="programme-eligibilite" className="space-y-8">
            <SectionIntro
                kicker="Éligibilité"
                titreId="programme-eligibilite"
                titre={
                    <>
                        Qui peut{' '}
                        <span className="italic text-[var(--st-terra)]">postuler</span>.
                    </>
                }
                texte="Trois conditions à remplir pour que le dossier passe en comité de sélection."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.ul
                {...(reduce ? {} : revealGroup(0, 0.09))}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
                {list.map((req, index) => (
                    <motion.li
                        key={index}
                        variants={riseSoft}
                        className="flex items-start gap-4 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5"
                    >
                        <span className="st-num shrink-0 text-[var(--st-terra)]">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[13px] leading-relaxed text-[var(--st-ink)]">
                            {req}
                        </span>
                    </motion.li>
                ))}
            </motion.ul>
        </section>
    );
}
