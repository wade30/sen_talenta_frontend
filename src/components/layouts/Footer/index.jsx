import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Logo from '../../ui/Logo.jsx';
import { BRAND } from '@/config/brand.js';
import { useAuth } from '@/services/context/AuthContext.jsx';
import { interestAPI } from '@/services/api/services.js';

const COLONNES = [
    { titre: 'Plateforme', liens: [['Projets à soutenir', '/projects'], ['Talents', '/talents'], ['Parcours de A à Z', '/ecosystem'], ['Offres et visibilité', '/pricing']] },
    { titre: 'Apprendre', liens: [['Academy', '/training'], ['Programmes', '/programs'], ['Opportunités', '/opportunities'], ['Événements', '/events']] },
    { titre: 'Confiance', liens: [['Sécurité des fonds', '/trust'], ['Questions fréquentes', '/faq'], ['Conditions d’utilisation', '/legal/terms'], ['Données personnelles', '/legal/privacy']] },
];

export default function Footer() {
    const { user } = useAuth();
    const [email, setEmail] = useState('');
    const [envoi, setEnvoi] = useState(false);

    useEffect(() => {
        if (user?.email) {
            setEmail(user.email);
        }
    }, [user]);

    const inscrire = async (e) => {
        e.preventDefault();
        setEnvoi(true);
        try {
            await interestAPI.inscrire({ email: email.trim(), service: 'infolettre' });
            toast.success('Merci ! Vous recevrez nos nouvelles.');
            if (!user) setEmail('');
        } catch (err) {
            toast.error(err?.response?.data?.message || err.message || 'Une erreur est survenue');
        } finally {
            setEnvoi(false);
        }
    };

    return (
        <footer className="mt-24 bg-slate-900 text-slate-300">
            <div className="bande-wax" aria-hidden="true" />
            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="lg:col-span-4">
                    <Logo clair />
                    <p className="mt-4 max-w-sm text-slate-300">{BRAND.tagline}</p>
                    <form onSubmit={inscrire} className="mt-6" aria-label="Infolettre">
                        <label htmlFor="infolettre" className="text-sm font-semibold text-white">Recevoir les nouveaux projets</label>
                        <div className="mt-2 flex gap-2">
                            <input
                                id="infolettre"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="vous@exemple.com"
                                autoComplete="email"
                                className="h-11 min-w-0 flex-1 rounded-xl border border-slate-600 bg-slate-800 px-3.5 text-white placeholder:text-slate-400"
                            />
                            <button disabled={envoi} className="h-11 rounded-xl bg-amber-400 px-4 font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-60">
                                {envoi ? 'Envoi...' : 'S’abonner'}
                            </button>
                        </div>
                    </form>
                </div>
                <nav className="grid gap-8 sm:grid-cols-3 lg:col-span-8" aria-label="Pied de page">
                    {COLONNES.map((c) => (
                        <div key={c.titre}>
                            <h2 className="font-display text-base font-bold text-white">{c.titre}</h2>
                            <ul className="mt-3 space-y-2">
                                {c.liens.map(([label, href]) => (
                                    <li key={href}><Link to={href} className="hover:text-amber-300">{label}</Link></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
            <div className="border-t border-slate-700/70">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
                    <p>© {new Date().getFullYear()} {BRAND.name}. Porté par {BRAND.porteurs.join(' et ')}, dans l’écosystème {BRAND.ecosysteme}.</p>
                    <p>{BRAND.contact.ville} · <a className="hover:text-amber-300" href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a></p>
                </div>
            </div>
        </footer>
    );
}