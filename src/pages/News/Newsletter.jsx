import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineCheck, HiOutlineMail } from 'react-icons/hi';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const reduce = useReducedMotion();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    return (
        <motion.section
            {...(reduce ? {} : revealGroup(0, 0.1))}
            aria-labelledby="newsletter-titre"
            className="relative overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] px-6 py-10 text-[var(--st-on-forest)] sm:px-10 sm:py-12"
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/10"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-8 size-40 rounded-full border border-white/10"
            />

            <div className="relative grid gap-9 lg:grid-cols-12 lg:items-end">
                <motion.div variants={riseSoft} className="lg:col-span-6">
                    <p className="st-kicker flex items-center gap-2.5 text-[var(--st-sun)]">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-sun)]" />
                        Infolettre
                    </p>

                    <h2
                        id="newsletter-titre"
                        className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
                    >
                        Les tendances ICC,{' '}
                        <span className="italic text-[var(--st-sun)]">chaque semaine</span>.
                    </h2>

                    <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#fbf6e9]/70">
                        Analyses, appels à projets et actualités du secteur, directement
                        dans votre boîte. Désinscription en un clic.
                    </p>
                </motion.div>

                <motion.div variants={riseSoft} className="lg:col-span-6">
                    {subscribed ? (
                        <div
                            role="status"
                            className="flex items-center gap-3 rounded-[1.25rem] border border-[var(--st-sun)]/40 bg-white/5 px-5 py-4"
                        >
                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--st-sun)] text-[#14231c]">
                                <HiOutlineCheck size={18} aria-hidden="true" />
                            </span>
                            <p className="text-[13px] leading-relaxed text-[#fbf6e9]/85">
                                Inscription enregistrée. La prochaine édition arrive
                                lundi.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <label htmlFor="newsletter-email" className="sr-only">
                                Votre adresse e-mail
                            </label>
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <div className="relative flex-1">
                                    <HiOutlineMail
                                        size={16}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--st-muted)]"
                                    />
                                    <input
                                        id="newsletter-email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="vous@exemple.com"
                                        className="st-field !pl-10"
                                    />
                                </div>
                                <button type="submit" className="st-btn st-btn--sun shrink-0">
                                    S’abonner
                                </button>
                            </div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/45">
                                Aucun partage de données · 1 envoi par semaine
                            </p>
                        </form>
                    )}
                </motion.div>
            </div>
        </motion.section>
    );
}
