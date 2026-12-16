import { motion, useReducedMotion } from 'framer-motion';

import { revealGroup, rise, riseSoft } from './motion.js';

/**
 * En-tête de section V3 : filet supérieur, surtitre mono, titre à gauche,
 * texte et action alignés à droite. Quatre tons pour les bandes de couleur.
 */
const TONS = {
    light: {
        filet: 'border-[var(--st-line)]',
        label: 'text-[var(--st-terra)]',
        puce: 'bg-[var(--st-terra)]',
        titre: 'text-[var(--st-ink)]',
        texte: 'text-[var(--st-muted)]',
    },
    forest: {
        filet: 'border-white/15',
        label: 'text-[var(--st-sun)]',
        puce: 'bg-[var(--st-sun)]',
        titre: 'text-[var(--st-on-forest)]',
        texte: 'text-[#fbf6e9]/70',
    },
    sun: {
        filet: 'border-[#14231c]/20',
        label: 'text-[#14231c]/75',
        puce: 'bg-[#14231c]',
        titre: 'text-[#14231c]',
        texte: 'text-[#14231c]/75',
    },
    terra: {
        filet: 'border-white/25',
        label: 'text-[#fff8ed]/85',
        puce: 'bg-[var(--st-sun)]',
        titre: 'text-[#fff8ed]',
        texte: 'text-[#fff8ed]/80',
    },
};

export default function SectionIntro({
    titre,
    texte,
    action,
    titreId,
    tone = 'light',
    className = '',
    titreClassName = '',
}) {
    const t = TONS[tone] ?? TONS.light;
    const reduce = useReducedMotion();
    const group = reduce ? {} : revealGroup(0, 0.09);

    return (
        <motion.div
            {...group}
            className={`talenta-section-intro border-t ${t.filet} ${className}`}
        >
            <div className="talenta-section-intro__row" data-has-description={Boolean(texte)}>
                <div className="min-w-0 max-w-3xl">
                    <motion.h2
                        variants={rise}
                        id={titreId}
                        className={`st-section-intro__title font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] ${t.titre} ${titreClassName}`}
                    >
                        {titre}
                    </motion.h2>
                </div>

                {(texte || action) && (
                    <motion.div
                        variants={riseSoft}
                        className="talenta-section-intro__details"
                    >
                        {texte && (
                            <p className={`max-w-[48ch] text-base leading-relaxed ${t.texte}`}>
                                {texte}
                            </p>
                        )}
                        {action && <div>{action}</div>}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
