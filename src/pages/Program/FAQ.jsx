import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiOutlinePlus } from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';

const FAQS = [
    {
        q: 'Le programme est-il 100 % gratuit ?',
        a: 'Oui. La plupart des programmes d’incubation TALENTA sont financés par nos partenaires et la communauté d’investisseurs.',
    },
    {
        q: 'Puis-je suivre la formation si je ne suis pas basé à Dakar ?',
        a: 'Absolument. Un format hybride (distanciel et masterclass en streaming) est prévu pour la diaspora et la sous-région.',
    },
];

export default function FAQ() {
    const [ouvert, setOuvert] = useState(null);
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="programme-faq" className="space-y-8">
            <SectionIntro
                kicker="Questions fréquentes"
                titreId="programme-faq"
                titre={
                    <>
                        Avant de{' '}
                        <span className="italic text-[var(--st-terra)]">postuler</span>.
                    </>
                }
                action={<span className="st-num text-[var(--st-muted)]">02</span>}
            />

            <div className="border-t border-[var(--st-line)]">
                {FAQS.map((faq, index) => {
                    const ouvert_ = ouvert === index;

                    return (
                        <div key={faq.q} className="border-b border-[var(--st-line)]">
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={ouvert_}
                                    onClick={() => setOuvert(ouvert_ ? null : index)}
                                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                                >
                                    <span className="text-[14.5px] font-semibold leading-snug text-[var(--st-ink)]">
                                        {faq.q}
                                    </span>
                                    <HiOutlinePlus
                                        size={18}
                                        aria-hidden="true"
                                        className={`mt-0.5 shrink-0 text-[var(--st-terra)] transition-transform duration-300 ${
                                            ouvert_ ? 'rotate-45' : ''
                                        }`}
                                    />
                                </button>
                            </h3>

                            <AnimatePresence initial={false}>
                                {ouvert_ && (
                                    <motion.div
                                        initial={reduce ? false : { height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={reduce ? {} : { height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <p className="max-w-[64ch] pb-6 text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
