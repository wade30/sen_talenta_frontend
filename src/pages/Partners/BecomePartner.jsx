import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export function BecomePartner() {
    const reasons = [
        'Accès direct au vivier de talents et projets culturels à fort potentiel',
        'Co-création d’appels à projets, bourses et programmes de formation sur-mesure',
        'Visibilité renforcée au sein de l’écosystème ICC en Afrique et à l’international',
        'Rapports d’impact et suivi précis des projets financés',
    ];
    const reduce = useReducedMotion();

    return (
        <motion.section
            id="devenir-partenaire"
            {...(reduce ? {} : revealGroup(0, 0.09))}
            aria-labelledby="devenir-partenaire-titre"
            className="scroll-mt-24 rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-clay)] px-6 py-10 sm:px-10 sm:py-12"
        >
            <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
                <motion.div variants={riseSoft} className="lg:col-span-5">
                    <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                        Pourquoi nous rejoindre
                    </p>

                    <h2
                        id="devenir-partenaire-titre"
                        className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[0.99] tracking-[-0.03em] text-[var(--st-ink)]"
                    >
                        Devenir partenaire{' '}
                        <span className="italic text-[var(--st-terra)]">TALENTA</span>.
                    </h2>

                    <a href="#contact-partner" className="st-btn st-btn--forest mt-7">
                        Ouvrir le formulaire
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </a>
                </motion.div>

                <motion.ol variants={riseSoft} className="lg:col-span-7">
                    {reasons.map((reason, i) => (
                        <li
                            key={reason}
                            className="flex items-start gap-4 border-t border-[var(--st-line)] py-4 last:border-b"
                        >
                            <span className="st-num shrink-0 pt-0.5 text-[var(--st-terra)]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[13.5px] leading-relaxed text-[var(--st-ink)]">
                                {reason}
                            </span>
                        </li>
                    ))}
                </motion.ol>
            </div>
        </motion.section>
    );
}

export default BecomePartner;
