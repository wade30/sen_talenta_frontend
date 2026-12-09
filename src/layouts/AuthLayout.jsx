import { Link, Outlet } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineLockClosed } from 'react-icons/hi';
import Logo from '../components/ui/Logo.jsx';
import ScrollToTop from '../components/layouts/ScrollToTop.jsx';
import { BRAND } from '../config/brand.js';

/** Écran partagé : un panneau wax à gauche (identité), le formulaire à droite. */
export default function AuthLayout() {
    return (
        <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <ScrollToTop />
            <aside className="motif-wax relative hidden flex-col justify-between p-10 text-white lg:flex" aria-hidden="false">
                <div className="absolute inset-0 bg-slate-900/80" />
                <div className="relative"><Logo clair /></div>
                <div className="relative max-w-md space-y-4">
                    <p className="font-display text-4xl font-extrabold leading-tight">{BRAND.promise}</p>
                    <p className="flex items-start gap-2 text-slate-200"><HiOutlineLockClosed className="mt-1 shrink-0" aria-hidden="true" />Connexion chiffrée, double vérification pour les opérations sensibles, aucune donnée bancaire conservée.</p>
                </div>
                <p className="relative text-sm text-slate-300">{BRAND.porteurs.join(' · ')}</p>
            </aside>
            <div className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
                <div className="mb-8 lg:hidden"><Logo /></div>
                <div className="w-full max-w-lg"><Outlet /></div>
                <Link to="/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300"><HiOutlineArrowLeft aria-hidden="true" />Retour à l’accueil</Link>
            </div>
        </div>
    );
}
