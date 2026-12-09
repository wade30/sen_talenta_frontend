
import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    HiOutlineX,
    HiOutlineUser,
    HiOutlineLogout,
} from "react-icons/hi";

import Button from "../../ui/Button.jsx";
import { LIENS_PRINCIPAUX } from "./liens.js";
import { useAuth } from "@/services/hooks/useAuth.js";
import { profilePathFor } from "@/config/roles.js";

export default function MobileNavbar({
                                         ouvert,
                                         onClose,
                                         onLogout,
                                     }) {
    const { user, isAuthenticated } = useAuth();

    const { pathname } = useLocation();
    const navigate = useNavigate();
    const fermerRef = useRef(null);

    // Fermer le menu après un changement de page.
    useEffect(() => {
        onClose();
    }, [pathname, onClose]);

    // Gestion du clavier et du défilement.
    useEffect(() => {
        if (!ouvert) return undefined;

        const surTouche = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", surTouche);

        const ancienOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        fermerRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", surTouche);
            document.body.style.overflow = ancienOverflow;
        };
    }, [ouvert, onClose]);

    if (!ouvert) return null;

    const ouvrirProfil = () => {
        const destination = profilePathFor(user);

        onClose();
        navigate(destination);
    };

    const liensNavigation = [
        { label: "Accueil", href: "/" },
        ...LIENS_PRINCIPAUX,
        { label: "Sécurité et confiance", href: "/trust" },
        { label: "Questions fréquentes", href: "/faq" },
    ];

    return (
        <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
        >
            <button
                type="button"
                className="absolute inset-0 h-full w-full cursor-default bg-slate-950/70"
                onClick={onClose}
                aria-label="Fermer le menu de navigation"
            />

            <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white p-5 shadow-2xl dark:bg-slate-950">
                <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                        Menu
                    </span>

                    <button
                        ref={fermerRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Fermer le menu"
                        className="grid size-10 place-items-center rounded-xl hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:hover:bg-slate-800"
                    >
                        <HiOutlineX size={22} />
                    </button>
                </div>

                <nav
                    className="mt-4 flex flex-1 flex-col gap-1"
                    aria-label="Navigation mobile"
                >
                    {liensNavigation.map((l, index) => (
                        <Link
                            key={`${l.href}-${index}`}
                            to={l.href}
                            onClick={onClose}
                            className="rounded-xl px-3 py-3 text-lg font-semibold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100 dark:hover:bg-slate-800"
                        >
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <div className="grid gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                    {isAuthenticated ? (
                        <>
                            <button
                                type="button"
                                onClick={ouvrirProfil}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-semibold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100 dark:hover:bg-slate-800"
                            >
                                <HiOutlineUser size={20} />
                                Mon profil
                            </button>

                            <Button
                                variante="contour"
                                onClick={onLogout}
                            >
                                <HiOutlineLogout
                                    size={18}
                                    className="mr-2 inline"
                                />
                                Se déconnecter
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                to="/auth/register"
                                variante="soleil"
                            >
                                Créer un compte
                            </Button>

                            <Button
                                to="/auth/login"
                                variante="contour"
                            >
                                Se connecter
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
