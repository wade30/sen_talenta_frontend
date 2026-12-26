
import { useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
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
    const dialogueRef = useRef(null);
    const fermerRef = useRef(null);

    // Fermer le menu après un changement de page.
    useEffect(() => {
        onClose();
    }, [pathname, onClose]);

    useEffect(() => {
        if (!ouvert) return undefined;

        const dialogue = dialogueRef.current;
        const grandEcran = window.matchMedia("(min-width: 64rem)");
        if (grandEcran.matches) {
            onClose();
            return undefined;
        }
        const adapterAuFormat = (event) => {
            if (event.matches) onClose();
        };

        const ancienOverflow = document.body.style.overflow;
        dialogue.showModal();
        document.body.style.overflow = "hidden";
        fermerRef.current?.focus();
        grandEcran.addEventListener("change", adapterAuFormat);

        return () => {
            grandEcran.removeEventListener("change", adapterAuFormat);
            dialogue.close();
            document.body.style.overflow = ancienOverflow;
        };
    }, [ouvert, onClose]);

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
        <dialog
            ref={dialogueRef}
            id="talenta-menu-mobile"
            className="talenta-menu-mobile"
            aria-labelledby="talenta-menu-mobile-titre"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="talenta-menu-mobile__contenu">
                <div className="flex items-center justify-between">
                    <h2 id="talenta-menu-mobile-titre" className="font-display text-2xl font-semibold">
                        Menu de navigation
                    </h2>

                    <button
                        ref={fermerRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Fermer le menu"
                        className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-[var(--st-clay)]"
                    >
                        <HiOutlineX size={22} aria-hidden="true" />
                    </button>
                </div>

                <nav
                    className="mt-4 flex flex-1 flex-col gap-1"
                    aria-label="Navigation mobile"
                >
                    {liensNavigation.map((l) => (
                        <NavLink
                            key={l.href}
                            to={l.href}
                            end={l.href === "/"}
                            onClick={onClose}
                            className="talenta-menu-mobile__lien"
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-4 grid gap-2 border-t border-[var(--st-line)] pt-4">
                    {isAuthenticated ? (
                        <>
                            <button
                                type="button"
                                onClick={ouvrirProfil}
                                className="talenta-menu-mobile__lien w-full gap-3 text-left"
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
        </dialog>
    );
}

