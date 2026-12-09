import { useState } from 'react';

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
        <article className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-white">Gestion des Cookies</h2>
                <p className="text-xs text-slate-400 font-medium mt-1">
                    Paramétrez l'utilisation des traceurs déposés lors de votre navigation.
                </p>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm font-medium">
                Les cookies nous permettent d'améliorer la performance de la plateforme et de mesurer l'audience des contenus. Vous pouvez personnaliser vos préférences ci-dessous :
            </p>

            <div className="space-y-4 pt-2">
                {/* Cookie nécessaire */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xs font-bold text-white">Cookies Essentiels</h3>
                        <p className="text-[11px] text-slate-500 font-medium">Nécessaires à la sécurité et à la connexion utilisateur (non désactivables).</p>
                    </div>
                    <input type="checkbox" checked disabled className="accent-amber-500 h-4 w-4 rounded cursor-not-allowed" />
                </div>

                {/* Cookie analytique */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xs font-bold text-white">Cookies Analytiques</h3>
                        <p className="text-[11px] text-slate-500 font-medium">Nous aident à comprendre l'utilisation des pages et à corriger les bugs.</p>
                    </div>
                    <input
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={() => handleToggle('analytics')}
                        className="accent-amber-500 h-4 w-4 rounded cursor-pointer"
                    />
                </div>

                {/* Cookie marketing */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xs font-bold text-white">Cookies Publicitaires & Réseaux</h3>
                        <p className="text-[11px] text-slate-500 font-medium">Permettent la recommandation de contenus personnalisés.</p>
                    </div>
                    <input
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={() => handleToggle('marketing')}
                        className="accent-amber-500 h-4 w-4 rounded cursor-pointer"
                    />
                </div>
            </div>

            <button
                type="button"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md"
            >
                Enregistrer mes préférences
            </button>
        </article>
    );
}