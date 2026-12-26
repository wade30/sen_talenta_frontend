import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Logo from '../../ui/Logo.jsx';
import { BRAND } from '@/config/brand.js';
import { useAuth } from '@/services/context/AuthContext.jsx';
import { interestAPI } from '@/services/api/services.js';

const COLONNES = [
    { titre: 'Plateforme', liens: [['À propos', '/about'], ['Projets à soutenir', '/projects'], ['Talents', '/talents'], ['Parcours de A à Z', '/ecosystem'], ['Offres et visibilité', '/pricing']] },
    { titre: 'Apprendre', liens: [['Academy', '/training'], ['Programmes', '/programs'], ['Opportunités', '/opportunities'], ['Événements', '/events']] },
    { titre: 'Confiance', liens: [['Sécurité des fonds', '/trust'], ['Questions fréquentes', '/faq'], ['Conditions d’utilisation', '/legal/terms'], ['Données personnelles', '/legal/privacy'], ['Mentions légales', '/legal/notice']] },
];

export default function Footer() {
    const { user } = useAuth();
    const [email, setEmail] = useState(null);
    const [envoi, setEnvoi] = useState(false);

    // L'e-mail saisi prime ; sinon on pré-remplit avec celui du compte connecté.
    const valeurEmail = email ?? user?.email ?? '';

    const inscrire = async (e) => {
        e.preventDefault();
        setEnvoi(true);
        try {
            await interestAPI.subscribe({ email: valeurEmail.trim(), service: 'infolettre' });
            toast.success('Merci ! Vous recevrez nos nouvelles.');
            if (!user) setEmail('');
        } catch (err) {
            toast.error(err?.response?.data?.message || err.message || 'Une erreur est survenue');
        } finally {
            setEnvoi(false);
        }
    };

    return (
        <footer className="st-forest-deep talenta-tisse talenta-tisse--foret talenta-footer mt-14 text-center text-[#fbf6e9]/75">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:gap-12 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8">
                <div className="min-w-0 lg:col-span-4">
                    <Logo clair />
                    <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#fbf6e9]/70">{BRAND.tagline}</p>

                    <form onSubmit={inscrire} className="mx-auto mt-7 max-w-sm" aria-label="Infolettre">
                        <label htmlFor="infolettre" className="text-sm font-semibold text-[var(--st-on-forest)]">Recevoir les nouveaux projets</label>
                        <div className="mt-2 flex gap-2">
                            <input
                                id="infolettre"
                                name="email"
                                type="email"
                                required
                                value={valeurEmail}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="vous@exemple.com"
                                autoComplete="email"
                                className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-left text-base text-white placeholder:text-[#fbf6e9]/40 transition-colors focus:border-[var(--st-sun)]/60 focus:bg-white/10"
                            />
                            <button
                                disabled={envoi}
                                className="h-11 rounded-full bg-[var(--st-sun)] px-4 text-sm font-semibold text-[#14231c] transition-colors duration-200 hover:bg-[#ffd166] disabled:pointer-events-none disabled:opacity-60"
                            >
                                {envoi ? 'Envoi…' : 'S’abonner'}
                            </button>
                        </div>
                    </form>
                </div>

                <nav className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-8 lg:col-span-8" aria-label="Pied de page">
                    {COLONNES.map((c) => (
                        <div key={c.titre} className="min-w-0 last:col-span-2 sm:last:col-span-1">
                            <h2 className="text-base font-semibold text-[var(--st-on-forest)]">{c.titre}</h2>
                            <ul className="mt-2 text-sm sm:mt-4 sm:space-y-2.5">
                                {c.liens.map(([label, href]) => (
                                    <li key={href}>
                                        <Link
                                            to={href}
                                            className="inline-flex min-h-11 items-center justify-center leading-snug text-[#fbf6e9]/70 transition-colors hover:text-[var(--st-on-forest)] sm:min-h-0"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>

            <div className="relative z-10 border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-6 pb-[calc(1.5rem_+_env(safe-area-inset-bottom,0px))] text-sm text-[#fbf6e9]/70 sm:px-6 lg:px-8">
                    <p>© {new Date().getFullYear()} {BRAND.name}. Porté par {BRAND.porteurs.join(' et ')}, dans l’écosystème {BRAND.ecosysteme}.</p>
                    <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                        <span>{BRAND.contact.ville}</span>
                        <a className="underline underline-offset-4 hover:text-[var(--st-sun)]" href={`mailto:${BRAND.contact.email}`}>
                            {BRAND.contact.email}
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
