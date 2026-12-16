import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { authAPI as authService } from '../../../services/api/services.js';

const KICKERS = {
    attente: 'Confirmation en cours',
    ok: 'Adresse confirmée',
    invalide: 'Lien invalide',
};

export default function VerifyEmail() {
    const [params] = useSearchParams();
    const token = params.get('token');
    const [etat, setEtat] = useState(token ? 'attente' : 'invalide');

    useEffect(() => {
        if (!token) return;
        authService
            .updateProfile(token)
            .then(() => setEtat('ok'))
            .catch(() => setEtat('invalide'));
    }, [token]);

    const contenu = {
        attente: ['Confirmation en cours…', null],
        ok: [
            'Adresse confirmée',
            'Votre compte est actif. Vous pouvez vous connecter.',
        ],
        invalide: [
            'Lien invalide ou expiré',
            'Reconnectez-vous : nous pourrons vous renvoyer un nouveau lien.',
        ],
    }[etat];

    return (
        <div role="status" aria-live="polite">
            <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                {KICKERS[etat]}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.6rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                {etat === 'attente' ? (
                    <>
                        Vérification en{' '}
                        <span className="italic text-[var(--st-terra)]">cours</span>.
                    </>
                ) : etat === 'ok' ? (
                    <>
                        Bienvenue sur{' '}
                        <span className="italic text-[var(--st-terra)]">TALENTA</span>.
                    </>
                ) : (
                    <>
                        Ce lien n’est plus{' '}
                        <span className="italic text-[var(--st-terra)]">valide</span>.
                    </>
                )}
            </h1>

            {etat === 'attente' && (
                <p className="mt-4 flex items-center gap-3 text-[13.5px] text-[var(--st-muted)]">
                    <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-[var(--st-forest)] border-t-transparent"
                    />
                    Nous confirmons votre adresse…
                </p>
            )}

            {contenu[1] && (
                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                    {contenu[1]}
                </p>
            )}

            {etat !== 'attente' && (
                <a href="/auth/login" className="st-btn st-btn--forest mt-8">
                    Aller à la connexion
                </a>
            )}
        </div>
    );
}
