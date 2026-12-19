import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';

import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const LABEL =
    'mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55';

export function ContactPartner() {
    const reduce = useReducedMotion();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique de soumission à implémenter
        alert('Demande de partenariat transmise avec succès !');
    };

    return (
        <motion.section
            id="contact-partner"
            {...(reduce ? {} : revealGroup(0, 0.08))}
            aria-labelledby="contact-partner-titre"
            className="relative scroll-mt-24 overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] px-6 py-10 text-[var(--st-on-forest)] sm:px-10 sm:py-12"
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -bottom-28 size-80 rounded-full border border-white/10"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/10"
            />

            <div className="relative grid gap-9 lg:grid-cols-12 lg:gap-12">
                <motion.div variants={riseSoft} className="lg:col-span-4">
                    <p className="st-kicker text-[var(--st-sun)]">Formulaire d’alliance</p>

                    <h2
                        id="contact-partner-titre"
                        className="mt-4 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1] tracking-[-0.03em]"
                    >
                        Proposer une{' '}
                        <span className="italic text-[var(--st-sun)]">alliance</span>.
                    </h2>

                    <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#fbf6e9]/70">
                        Vous représentez un fonds, une institution ou une entreprise tech ?
                        Contactez notre pôle Partenariats.
                    </p>

                    <ul className="mt-7 space-y-3 border-t border-white/15 pt-5">
                        <li className="flex items-center gap-3">
                            <HiOutlineMail
                                size={15}
                                aria-hidden="true"
                                className="shrink-0 text-[var(--st-sun)]"
                            />
                            <a
                                href="mailto:partenariats@talenta.africa"
                                className="break-all text-[13px] text-[#fbf6e9]/80 transition-colors hover:text-[var(--st-sun)]"
                            >
                                partenariats@talenta.africa
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <HiOutlinePhone
                                size={15}
                                aria-hidden="true"
                                className="shrink-0 text-[var(--st-sun)]"
                            />
                            <a
                                href="tel:+221338000000"
                                className="text-[13px] text-[#fbf6e9]/80 transition-colors hover:text-[var(--st-sun)]"
                            >
                                +221 33 800 00 00
                            </a>
                        </li>
                    </ul>
                </motion.div>

                <motion.form
                    variants={riseSoft}
                    onSubmit={handleSubmit}
                    className="space-y-4 lg:col-span-8"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="partenaire-structure" className={LABEL}>
                                Nom de la structure
                            </label>
                            <input
                                id="partenaire-structure"
                                type="text"
                                className="st-field"
                                placeholder="Ex. Fondation Culture"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="partenaire-type" className={LABEL}>
                                Type de partenariat
                            </label>
                            <select
                                id="partenaire-type"
                                className="st-field cursor-pointer"
                                defaultValue="financial"
                            >
                                <option value="financial">Financier / Mécénat</option>
                                <option value="strategic">Stratégique &amp; co-création</option>
                                <option value="technical">Technique / Infrastructure</option>
                                <option value="institutional">Institutionnel</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="partenaire-email" className={LABEL}>
                            E-mail professionnel
                        </label>
                        <input
                            id="partenaire-email"
                            type="email"
                            autoComplete="email"
                            className="st-field"
                            placeholder="contact@organisme.org"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="partenaire-message" className={LABEL}>
                            Message / objectifs
                        </label>
                        <textarea
                            id="partenaire-message"
                            rows={4}
                            className="st-field min-h-32 resize-none py-3 leading-relaxed"
                            placeholder="Présentez brièvement vos intentions…"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/45">
                            Réponse sous 5 jours ouvrés
                        </p>
                        <button type="submit" className="st-btn st-btn--sun">
                            Envoyer la demande
                        </button>
                    </div>
                </motion.form>
            </div>
        </motion.section>
    );
}

export default ContactPartner;
