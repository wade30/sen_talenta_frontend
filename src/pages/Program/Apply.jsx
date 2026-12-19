import { motion, useReducedMotion } from 'framer-motion';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const LABEL =
    'mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55';

/** Formulaire de candidature, posé sur le panneau forêt de fin de page. */
export default function Apply() {
    const reduce = useReducedMotion();

    return (
        <motion.section
            id="candidature"
            {...(reduce ? {} : revealGroup(0, 0.08))}
            aria-labelledby="programme-candidature"
            className="relative scroll-mt-24 overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] px-6 py-10 text-[var(--st-on-forest)] sm:px-10 sm:py-12"
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border border-white/10"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-24 size-80 rounded-full border border-white/10"
            />

            <div className="relative grid gap-9 lg:grid-cols-12 lg:gap-12">
                <motion.div variants={riseSoft} className="lg:col-span-5">
                    <p className="st-kicker text-[var(--st-sun)]">Rejoindre la promotion</p>

                    <h2
                        id="programme-candidature"
                        className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[1] tracking-[-0.03em]"
                    >
                        Postuler au{' '}
                        <span className="italic text-[var(--st-sun)]">programme</span>.
                    </h2>

                    <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#fbf6e9]/70">
                        Remplissez le formulaire : le comité pédagogique examine chaque
                        dossier et répond sous 48 h.
                    </p>

                    <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                        <div>
                            <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                Réponse
                            </dt>
                            <dd className="mt-1 font-display text-[1.4rem] font-semibold leading-none text-[var(--st-sun)]">
                                48 h
                            </dd>
                        </div>
                        <div>
                            <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                Places
                            </dt>
                            <dd className="mt-1 font-display text-[1.4rem] font-semibold leading-none text-[var(--st-sun)]">
                                24
                            </dd>
                        </div>
                    </dl>
                </motion.div>

                <motion.form
                    variants={riseSoft}
                    className="space-y-4 lg:col-span-7"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="cand-nom" className={LABEL}>
                                Nom complet
                            </label>
                            <input
                                id="cand-nom"
                                type="text"
                                required
                                autoComplete="name"
                                className="st-field"
                                placeholder="Prénom Nom"
                            />
                        </div>

                        <div>
                            <label htmlFor="cand-email" className={LABEL}>
                                Email professionnel
                            </label>
                            <input
                                id="cand-email"
                                type="email"
                                required
                                autoComplete="email"
                                className="st-field"
                                placeholder="vous@exemple.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="cand-portfolio" className={LABEL}>
                            Lien portfolio / projet
                        </label>
                        <input
                            id="cand-portfolio"
                            type="url"
                            className="st-field"
                            placeholder="https://"
                        />
                    </div>

                    <div>
                        <label htmlFor="cand-motivation" className={LABEL}>
                            Motivation
                        </label>
                        <textarea
                            id="cand-motivation"
                            rows={4}
                            required
                            className="st-field min-h-32 resize-none py-3 leading-relaxed"
                            placeholder="Décrivez votre projet en quelques lignes…"
                        />
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/45">
                            Dossier examiné sous 48 h
                        </p>
                        <button type="submit" className="st-btn st-btn--sun">
                            Soumettre ma candidature
                        </button>
                    </div>
                </motion.form>
            </div>
        </motion.section>
    );
}
