import { useCallback, useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { HiOutlineUserCircle, HiOutlineLogout, HiOutlineUser } from 'react-icons/hi';
import { Menu } from 'lucide-react';

import Logo from '../../ui/Logo.jsx';
import Button from '../../ui/Button.jsx';
import MobileNavbar from './MobileNavbar.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { LIENS_PRINCIPAUX } from './liens.js';
import { useAuth } from '@/services/hooks/useAuth.js';
import { profilePathFor } from '@/config/roles.js';

export default function Navbar() {
    const [menuOuvert, setMenuOuvert] = useState(false);
    const [profilOuvert, setProfilOuvert] = useState(false);
    const [masque, setMasque] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();
    const { pathname } = useLocation();

    const fermerMenu = useCallback(() => setMenuOuvert(false), []);

    // Changement de page : la navbar revient, même si l'ancienne page était défilée.
    useEffect(() => {
        setMasque(false);
    }, [pathname]);

    // La navbar se retire quand on descend, revient dès qu'on remonte.
    // Un menu ouvert la fige en place pour ne pas couper l'interaction.
    useEffect(() => {
        let dernier = window.scrollY;
        let frame = 0;

        const mesurer = () => {
            frame = 0;
            const y = window.scrollY;
            const delta = y - dernier;

            if (y < 96 || menuOuvert || profilOuvert) {
                setMasque(false);
            } else if (delta > 8) {
                setMasque(true);
            } else if (delta < -8) {
                setMasque(false);
            }

            dernier = y;
        };

        const surDefilement = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(mesurer);
        };

        surDefilement();
        window.addEventListener('scroll', surDefilement, { passive: true });

        return () => {
            window.removeEventListener('scroll', surDefilement);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [menuOuvert, profilOuvert]);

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

            <header
                className={`st-nav sticky top-0 z-50 border-b pt-[env(safe-area-inset-top,0px)] will-change-transform transition-transform duration-300 motion-reduce:transition-none ${
                    masque ? '-translate-y-full' : 'translate-y-0'
                }`}
            >
                <div className="talenta-nav__inner mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 xl:gap-4">
                    <Logo />

                    <nav
                        aria-label="Navigation principale"
                        className="hidden items-center gap-0.5 lg:flex xl:gap-1"
                    >
                        {LIENS_PRINCIPAUX.map((l) => (
                            <NavLink
                                key={l.href}
                                to={l.href}
                                className={({ isActive }) =>
                                        `nav-link inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-[0.8125rem] font-semibold transition-colors xl:px-3 xl:text-sm ${
                                        isActive
                                            ? 'text-[var(--st-ink)]'
                                            : 'text-[var(--st-muted)] hover:text-[var(--st-ink)]'
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-1.5">
                        <ThemeToggle />

                        {/* Actions du compte sur ordinateur */}
                        <div className="ml-1 hidden items-center gap-2 sm:flex">
                            {isAuthenticated ? (
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setProfilOuvert((ouvert) => !ouvert)}
                                        aria-label="Ouvrir le menu du profil"
                                        aria-expanded={profilOuvert}
                                        className="flex items-center gap-2 rounded-full border border-[var(--st-line)] bg-[var(--st-card)] py-1 pl-1 pr-3 transition hover:border-[var(--st-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--st-terra)]"
                                    >
                                        {avatarUrl ? (
                                            <img
                                                src={avatarUrl}
                                                alt=""
                                                className="size-9 rounded-full object-cover"
                                            />
                                        ) : (
                                            <span className="grid size-9 place-items-center rounded-full bg-[var(--st-clay)] text-sm font-bold text-[var(--st-forest)]">
                                                {initiales || <HiOutlineUserCircle size={24} />}
                                            </span>
                                        )}

                                        <span className="max-w-36 truncate text-sm font-semibold text-[var(--st-ink)]">
                                            {nomComplet}
                                        </span>
                                    </button>

                                    {profilOuvert && (
                                        <div
                                            className="popover absolute right-0 top-full z-[60] mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--st-line)] bg-[var(--st-card)] p-2 shadow-xl"
                                        >
                                            <div className="border-b border-[var(--st-line)] px-3 py-2">
                                                <p className="truncate text-sm font-semibold text-[var(--st-ink)]">
                                                    {nomComplet}
                                                </p>
                                                <p className="truncate text-xs text-[var(--st-muted)]">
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
                                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--st-ink)] hover:bg-[var(--st-clay)]"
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
                                        variante="lien"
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
                            aria-controls="talenta-menu-mobile"
                            className="grid size-11 place-items-center rounded-lg text-[var(--st-ink)] hover:bg-[var(--st-clay)] lg:hidden"
                        >
                            <Menu size={22} strokeWidth={1.85} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <MobileNavbar
                ouvert={menuOuvert}
                onClose={fermerMenu}
                onLogout={quitter}
            />
        </>
    );
}

