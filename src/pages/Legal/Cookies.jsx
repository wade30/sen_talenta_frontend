import { useState } from 'react';

const TRACEURS = [
    {
        cle: 'necessary',
        titre: 'Cookies essentiels',
        texte:
            'Nécessaires à la sécurité et à la connexion utilisateur. Ils ne peuvent pas être désactivés.',
        verrouille: true,
    },
    {
        cle: 'analytics',
        titre: 'Cookies analytiques',
        texte:
            'Nous aident à comprendre l’utilisation des pages et à corriger les bugs.',
    },
    {
        cle: 'marketing',
        titre: 'Cookies publicitaires & réseaux',
        texte: 'Permettent la recommandation de contenus personnalisés.',
    },
];

export default function Cookies() {
    const [preferences, setPreferences] = useState({
        necessary: true,
        analytics: true,
        marketing: false,
    });

    const handleToggle = (key) => {
        if (key === 'necessary') return;
        setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <article>
            <header className="border-b border-[var(--st-line)] pb-6">
                <p className="st-kicker text-[var(--st-terra)]">Traceurs & consentement</p>
                <h2 className="!mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Gestion des cookies
                </h2>
            </header>

            <p className="!mt-6 text-[14px] leading-relaxed text-[var(--st-muted)]">
                Les cookies nous permettent d’améliorer la performance de la plateforme
                et de mesurer l’audience des contenus. Personnalisez vos préférences
                ci-dessous.
            </p>

            <ul className="!mt-6 space-y-2">
                {TRACEURS.map((traceur) => {
                    const actif = preferences[traceur.cle];
                    return (
                        <li
                            key={traceur.cle}
                            className="flex items-start justify-between gap-5 rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-bg)] p-5"
                        >
                            <div className="min-w-0">
                                <h3 className="!mt-0 !text-[14px] !font-semibold text-[var(--st-ink)]">
                                    {traceur.titre}
                                </h3>
                                <p className="!mt-1.5 text-[12.5px] leading-relaxed text-[var(--st-muted)]">
                                    {traceur.texte}
                                </p>
                            </div>

                            <label className="relative mt-1 inline-flex shrink-0 cursor-pointer items-center">
                                <input
                                    type="checkbox"
                                    checked={actif}
                                    disabled={traceur.verrouille}
                                    onChange={() => handleToggle(traceur.cle)}
                                    className="peer sr-only"
                                    aria-label={traceur.titre}
                                />
                                <span
                                    aria-hidden="true"
                                    className={`relative block h-6 w-11 rounded-full transition-colors ${
                                        actif ? 'bg-[var(--st-forest)]' : 'bg-[var(--st-clay-deep)]'
                                    } ${traceur.verrouille ? 'opacity-60' : ''}`}
                                >
                                    <span
                                        className={`absolute top-0.5 size-5 rounded-full bg-[var(--st-card)] shadow-sm transition-all ${
                                            actif ? 'left-[1.375rem]' : 'left-0.5'
                                        }`}
                                    />
                                </span>
                            </label>
                        </li>
                    );
                })}
            </ul>

            <button
                type="button"
                className="st-btn st-btn--forest !mt-7"
            >
                Enregistrer mes préférences
            </button>
        </article>
    );
}
