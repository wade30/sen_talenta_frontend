import { useCallback, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineUserCircle, HiOutlineLogout, HiOutlineUser } from 'react-icons/hi';

import Logo from '../../ui/Logo.jsx';
import Button from '../../ui/Button.jsx';
import MobileNavbar from './MobileNavbar.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { LIENS_PRINCIPAUX } from './liens.js';
import { useAuth } from '@/services/hooks/useAuth.js';
import {profilePathFor} from "@/config/roles.js";

export default function Navbar() {
    const [menuOuvert, setMenuOuvert] = useState(false);
    const [profilOuvert, setProfilOuvert] = useState(false);

    const {user, isAuthenticated, logout,} = useAuth();

    const navigate = useNavigate();

    const fermerMenu = useCallback(() => setMenuOuvert(false), []);

    const quitter = async () => {
        try {
            await logout();
            setProfilOuvert(false);
            setMenuOuvert(false);
            navigate('/');
        } catch (error) {
            console.error('Erreur lors de la déconnexion :', error);
        }
    };

    // Récupérer le nom et le prénom selon les champs disponibles.
    const nomComplet =
        user?.full_name ||
        user?.fullName ||
        user?.name ||
        [user?.first_name, user?.last_name].filter(Boolean).join(' ') ||
        user?.email ||
        'Mon compte';

    // Générer les initiales à partir du nom.
    const initiales = nomComplet
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((mot) => mot[0].toUpperCase())
        .join('');

    // Prendre en charge plusieurs noms possibles pour l'avatar.
    const avatarUrl = user?.avatar || user?.profile?.avatar || user?.photo || null;

    return (
        <>
            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
            >
                Aller au contenu
            </a>

            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <Logo />

                    <nav
                        aria-label="Navigation principale"
                        className="hidden items-center gap-1 lg:flex"
                    >
                        {LIENS_PRINCIPAUX.map((l) => (
                            <NavLink
                                key={l.href}
                                to={l.href}
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors ${
                                        isActive
                                            ? 'bg-blue-50 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200'
                                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-1.5">
                        <ThemeToggle />

                        {/* Actions du compte sur ordinateur */}
                        <div className="ml-1 hidden items-center gap-2 sm:flex">
                            {isAuthenticated  ? (
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setProfilOuvert((ouvert) => !ouvert)}
                                        aria-label="Ouvrir le menu du profil"
                                        aria-expanded={profilOuvert}
                                        className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                                    >
                                        {avatarUrl ? (
                                            <img
                                                src={avatarUrl}
                                                alt=""
                                                className="size-9 rounded-full object-cover"
                                            />
                                        ) : (
                                            <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                {initiales || <HiOutlineUserCircle size={24} />}
                                            </span>
                                        )}

                                        <span className="max-w-36 truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                                            {nomComplet}
                                        </span>
                                    </button>

                                    {profilOuvert && (
                                        <div
                                            className="absolute right-0 top-full z-[60] mt-2 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                                        >
                                            <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                                                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                                    {nomComplet}
                                                </p>
                                                <p className="truncate text-xs text-slate-500">
                                                    {user?.email}
                                                </p>
                                            </div>


                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const path = profilePathFor(user);

                                                    setProfilOuvert(false);
                                                    setMenuOuvert(false);
                                                    navigate(path);
                                                }}
                                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                            >
                                                <HiOutlineUser size={18} />
                                                Mon profil
                                            </button>


                                            <button
                                                type="button"
                                                onClick={quitter}
                                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                                            >
                                                <HiOutlineLogout size={18} />
                                                Se déconnecter
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Button
                                        to="/auth/login"
                                        variante="discret"
                                        taille="sm"
                                    >
                                        Se connecter
                                    </Button>

                                    <Button
                                        to="/auth/register"
                                        variante="soleil"
                                        taille="sm"
                                    >
                                        Créer un compte
                                    </Button>
                                </>
                            )}
                        </div>

                        {/* Menu mobile */}
                        <button
                            type="button"
                            onClick={() => setMenuOuvert(true)}
                            aria-label="Ouvrir le menu"
                            aria-expanded={menuOuvert}
                            className="grid size-10 place-items-center rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            <HiOutlineMenu size={22} />
                        </button>
                    </div>
                </div>

                <div className="bande-wax" aria-hidden="true" />
            </header>

            <MobileNavbar
                ouvert={menuOuvert}
                onClose={fermerMenu}
                onLogout={quitter}
                user={user}
                isAuthenticated={isAuthenticated}
                onProfile={() => {
                    setProfilOuvert(false);
                    setMenuOuvert(false);
                    navigate(profilePathFor(user));
                }}
            />
        </>
    );
}