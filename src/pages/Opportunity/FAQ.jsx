// FAQ.jsx
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiOutlinePlus } from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';

function FAQ({ items = [] }) {
    const [ouvert, setOuvert] = useState(null);
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="opp-faq" className="space-y-8">
            <SectionIntro
                kicker="Questions fréquentes"
                titreId="opp-faq"
                titre={
                    <>
                        Avant de{' '}
                        <span className="italic text-[var(--st-terra)]">déposer</span>.
                    </>
                }
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(items.length).padStart(2, '0')}
                    </span>
                }
            />

            <div className="border-t border-[var(--st-line)]">
                {items.map((item, index) => {
                    const ouvert_ = ouvert === index;

                    return (
                        <div key={item.q} className="border-b border-[var(--st-line)]">
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={ouvert_}
                                    onClick={() => setOuvert(ouvert_ ? null : index)}
                                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                                >
                                    <span className="text-[14.5px] font-semibold leading-snug text-[var(--st-ink)]">
                                        {item.q}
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
                                            {item.a}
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

export default FAQ;
