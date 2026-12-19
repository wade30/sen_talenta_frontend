import { useState } from 'react';
import { HiOutlineCheckCircle } from 'react-icons/hi';

const LABEL =
    'mb-1.5 block text-sm font-semibold text-[var(--st-ink)]';

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section
            id="formulaire-contact"
            aria-labelledby="contact-formulaire-titre"
            className="scroll-mt-24 rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6 sm:p-9"
        >
            <h2
                id="contact-formulaire-titre"
                className="talenta-contact-heading"
            >
                Écrire un message
            </h2>
            <p className="mt-2 text-base text-[var(--st-muted)]">
                Vous pouvez essayer ce formulaire de démonstration. Pour joindre l’équipe, utilisez l’adresse de contact indiquée sur cette page.
            </p>

            {submitted ? (
                <div
                    role="status"
                    className="mt-7 flex items-start gap-4 rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-bg)] p-5"
                >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--st-forest)] text-[var(--st-on-forest)]">
                        <HiOutlineCheckCircle size={20} aria-hidden="true" />
                    </span>
                    <div>
                        <h3 className="text-[14px] font-semibold text-[var(--st-ink)]">
                            Formulaire testé
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--st-muted)]">
                            Votre message n’a pas été envoyé.
                        </p>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="contact-nom" className={LABEL}>
                                Nom complet
                            </label>
                            <input
                                id="contact-nom"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Ex. Awa Ndiaye"
                                className="st-field"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-email" className={LABEL}>
                                Adresse e-mail
                            </label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="awa@exemple.com"
                                className="st-field"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="contact-tel" className={LABEL}>
                                Téléphone (optionnel)
                            </label>
                            <input
                                id="contact-tel"
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                placeholder="+221 77 000 00 00"
                                className="st-field"
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-sujet" className={LABEL}>
                                Sujet de la demande
                            </label>
                            <select id="contact-sujet" name="subject" className="st-field cursor-pointer">
                                <option value="general">Information générale</option>
                                <option value="courses">Formations &amp; cours</option>
                                <option value="partnership">Partenariat &amp; mécénat</option>
                                <option value="support">Support technique</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact-message" className={LABEL}>
                            Votre message
                        </label>
                        <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            placeholder="Détaillez votre demande…"
                            className="st-field min-h-32 resize-none py-3 leading-relaxed"
                            required
                        />
                    </div>

                    <div className="pt-1">
                        <button type="submit" className="st-btn st-btn--forest">
                            Tester le formulaire
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}
