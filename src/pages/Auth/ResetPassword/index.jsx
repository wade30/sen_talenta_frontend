import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import FieldV3 from '../FieldV3.jsx';
import { schemaNouveauMdp } from '../schemas.js';
import { authAPI as authService } from '../../../services/api/services.js';

export default function ResetPassword() {
    const [params] = useSearchParams();
    const token = params.get('token');
    const [fait, setFait] = useState(false);
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schemaNouveauMdp) });

    const soumettre = handleSubmit(async ({ password }) => {
        try {
            await authService.updateProfile({ token, password });
            setFait(true);
        } catch (e) {
            setError('root', { message: e.message });
        }
    });

    if (!token && !fait) {
        return (
            <div>
                <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                    Lien invalide
                </p>

                <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                    Ce lien a <span className="italic text-[var(--st-terra)]">expiré</span>.
                </h1>

                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                    Ce lien est incomplet ou a expiré. Demandez-en un nouveau pour
                    réinitialiser votre mot de passe.
                </p>

                <Link to="/auth/forgot-password" className="st-btn st-btn--forest mt-8">
                    Demander un nouveau lien
                </Link>
            </div>
        );
    }

    if (fait) {
        return (
            <div>
                <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                    Compte sécurisé
                </p>

                <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                    Mot de passe mis à{' '}
                    <span className="italic text-[var(--st-terra)]">jour</span>.
                </h1>

                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                    Vous pouvez désormais vous connecter avec votre nouveau mot de passe.
                </p>

                <Link to="/auth/login" className="st-btn st-btn--forest mt-8">
                    Se connecter
                </Link>
            </div>
        );
    }

    return (
        <div>
            <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                Nouveau mot de passe
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                Choisissez un mot de{' '}
                <span className="italic text-[var(--st-terra)]">passe</span>.
            </h1>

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
                    label="Nouveau mot de passe"
                    type="password"
                    autoComplete="new-password"
                    aide="10 caractères minimum, avec majuscule, minuscule et chiffre."
                    erreur={errors.password?.message}
                    {...register('password')}
                />

                <FieldV3
                    label="Confirmer"
                    type="password"
                    autoComplete="new-password"
                    erreur={errors.confirmation?.message}
                    {...register('confirmation')}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="st-btn st-btn--forest w-full"
                >
                    {isSubmitting ? 'Enregistrement…' : 'Enregistrer'}
                </button>

                <p className="pt-2 text-center">
                    <Link
                        to="/auth/login"
                        className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-ink)]"
                    >
                        Annuler
                    </Link>
                </p>
            </form>
        </div>
    );
}
