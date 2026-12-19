import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowLeft } from 'react-icons/hi';

import FieldV3 from '../FieldV3.jsx';
import { schemaEmail } from '../schemas.js';
import { authAPI as authService } from '../../../services/api/services.js';

export default function ForgotPassword() {
    const [fait, setFait] = useState(false);
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schemaEmail) });

    const soumettre = handleSubmit(async ({ email }) => {
        try {
            await authService.updateProfile(email);
            setFait(true);
        } catch (e) {
            setError('root', { message: e.message });
        }
    });

    if (fait) {
        return (
            <div>
                <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                    Demande enregistrée
                </p>

                <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                    Vérifiez vos <span className="italic text-[var(--st-terra)]">e-mails</span>.
                </h1>

                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                    Si un compte existe pour cette adresse, un lien de réinitialisation vient
                    d’être envoyé. Il expire au bout d’une heure.
                </p>

                <Link to="/auth/login" className="st-btn st-btn--forest mt-8">
                    Retour à la connexion
                </Link>
            </div>
        );
    }

    return (
        <div>
            <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                Accès au compte
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                Mot de passe <span className="italic text-[var(--st-terra)]">oublié</span>.
            </h1>

            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                Indiquez l’adresse de votre compte pour recevoir un lien de réinitialisation.
            </p>

            <form onSubmit={soumettre} className="mt-7 space-y-4" noValidate>
                {errors.root && (
                    <p
                        role="alert"
                        className="rounded-[1rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-4 py-3 text-[12.5px] font-medium leading-relaxed text-[var(--st-terra-deep)]"
                    >
                        {errors.root.message}
                    </p>
                )}

                <FieldV3
                    label="Adresse e-mail"
                    type="email"
                    autoComplete="email"
                    placeholder="nom@exemple.com"
                    erreur={errors.email?.message}
                    {...register('email')}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="st-btn st-btn--forest w-full"
                >
                    {isSubmitting ? 'Envoi en cours…' : 'Envoyer le lien'}
                </button>

                <p className="pt-2 text-center">
                    <Link
                        to="/auth/login"
                        className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-ink)]"
                    >
                        <HiOutlineArrowLeft size={12} aria-hidden="true" />
                        Retour à la connexion
                    </Link>
                </p>
            </form>
        </div>
    );
}
