// Apply.jsx
import { motion, useReducedMotion } from 'framer-motion';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const LABEL =
    'mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55';

function Apply() {
    const reduce = useReducedMotion();

    return (
        <motion.section
            id="candidature"
            {...(reduce ? {} : revealGroup(0, 0.08))}
            aria-labelledby="opp-candidature"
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
                    <p className="st-kicker text-[var(--st-sun)]">Dépôt de dossier</p>

                    <h2
                        id="opp-candidature"
                        className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-semibold leading-[1] tracking-[-0.03em]"
                    >
                        Soumettre votre{' '}
                        <span className="italic text-[var(--st-sun)]">candidature</span>.
                    </h2>

                    <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#fbf6e9]/70">
                        Un seul dossier par porteur de projet et par session. Les résultats
                        sont annoncés 3 semaines après la clôture.
                    </p>
                </motion.div>

                <motion.form
                    variants={riseSoft}
                    className="space-y-4 lg:col-span-7"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div>
                        <label htmlFor="opp-nom" className={LABEL}>
                            Nom du projet / candidat
                        </label>
                        <input
                            id="opp-nom"
                            type="text"
                            required
                            className="st-field"
                            placeholder="Titre du projet"
                        />
                    </div>

                    <div>
                        <label htmlFor="opp-lien" className={LABEL}>
                            Lien portfolio / dossier
                        </label>
                        <input
                            id="opp-lien"
                            type="url"
                            required
                            className="st-field"
                            placeholder="https://"
                        />
                    </div>

                    <div>
                        <label htmlFor="opp-note" className={LABEL}>
                            Note d’intention
                        </label>
                        <textarea
                            id="opp-note"
                            rows={4}
                            required
                            className="st-field min-h-32 resize-none py-3 leading-relaxed"
                            placeholder="Résumez le projet et son état d’avancement…"
                        />
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/45">
                            Dossier examiné sous 3 semaines
                        </p>
                        <button type="submit" className="st-btn st-btn--sun">
                            Envoyer ma candidature
                        </button>
                    </div>
                </motion.form>
            </div>
        </motion.section>
    );
}

export default Apply;
