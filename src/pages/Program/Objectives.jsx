import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export default function Objectives({ items = [] }) {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="programme-objectifs" className="space-y-8">
            <SectionIntro
                kicker="Résultats attendus"
                titreId="programme-objectifs"
                titre={
                    <>
                        Objectifs <span className="italic text-[var(--st-terra)]">clés</span>.
                    </>
                }
                texte="Ce que chaque participant doit maîtriser à la sortie de la promotion."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(items.length).padStart(2, '0')}
                    </span>
                }
            />

            <motion.ol
                {...(reduce ? {} : revealGroup(0, 0.08))}
                className="border-t border-[var(--st-line)]"
            >
                {items.map((item, index) => (
                    <motion.li
                        key={index}
                        variants={riseSoft}
                        className="flex items-start gap-4 border-b border-[var(--st-line)] py-4"
                    >
                        <span className="st-num shrink-0 pt-0.5 text-[var(--st-terra)]">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[14px] leading-relaxed text-[var(--st-ink)]">
                            {item}
                        </span>
                    </motion.li>
                ))}
            </motion.ol>
        </section>
    );
}
