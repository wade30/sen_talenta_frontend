import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, CircleHelp } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

export default function Accordion({ items = [], searchQuery }) {
    const [openId, setOpenId] = useState(null);
    const accordionId = useId();
    const reduce = useReducedMotion();

    const toggleOpen = (id) => {
        setOpenId(openId === id ? null : id);
    };

    if (!items.length) {
        return (
            <div className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] bg-[var(--st-card)] px-6 py-14 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--st-clay)] text-[var(--st-terra)]">
                    <CircleHelp size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-[var(--st-ink)]">
                    Aucune question trouvée
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
                    {searchQuery
                        ? `Aucun résultat pour « ${searchQuery} ». Essayez un autre mot-clé.`
                        : 'Aucune question disponible dans cette catégorie.'}
                </p>
            </div>
        );
    }

    return (
        <div className="border-t border-[var(--st-line)]">
            {items.map((item, index) => {
                const isOpen = openId === item.id;
                const panneauId = `${accordionId}-panneau-${index}`;
                const boutonId = `${accordionId}-bouton-${index}`;

                return (
                    <div key={item.id} className="border-b border-[var(--st-line)]">
                        <h3>
                            <button
                                id={boutonId}
                                type="button"
                                onClick={() => toggleOpen(item.id)}
                                aria-expanded={isOpen}
                                aria-controls={panneauId}
                                className="talenta-disclosure flex w-full items-start gap-4 py-5 text-left"
                            >
                                <span
                                    className={`flex-1 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] transition-colors sm:text-[1.15rem] ${
                                        isOpen
                                            ? 'text-[var(--st-terra)]'
                                            : 'text-[var(--st-ink)]'
                                    }`}
                                >
                                    {item.question}
                                </span>

                                <ChevronDown size={20} aria-hidden="true" className="talenta-disclosure__icon" />
                            </button>
                        </h3>

                        <div id={panneauId} role="region" aria-labelledby={boutonId} aria-hidden={!isOpen}>
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={reduce ? false : { height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
                                        className="overflow-hidden"
                                    >
                                        <p className="max-w-[65ch] pb-5 pr-7 text-base leading-relaxed text-[var(--st-muted)]">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
