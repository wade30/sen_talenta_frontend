import { useState } from "react";
import {
    Link,
    NavLink,
    Outlet,
    useNavigate,
} from "react-router-dom";
import {
    HiOutlineViewGrid,
    HiOutlineUser,
    HiOutlineFolder,
    HiOutlineCurrencyDollar,
    HiOutlineBell,
    HiOutlineCog,
    HiOutlineMenu,
    HiOutlineX,
    HiOutlineLogout,
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
} from "react-icons/hi";

import Logo from "../../components/ui/Logo.jsx";
import ThemeToggle from "../../components/layouts/Navbar/ThemeToggle.jsx";
import { useAuth } from "@/services/hooks/useAuth.js";
import { ROLES, normalizeRole } from "@/config/roles.js";
import { initiales } from "@/lib/format.js";

const MODULES = {
    profile: {
        label: "Mon profil",
        icon: HiOutlineUser,
    },
    "projects/*": {
        label: "Mes projets",
        icon: HiOutlineFolder,
    },
    "donations/*": {
        label: "Mes contributions",
        icon: HiOutlineCurrencyDollar,
    },
    "wallet/*": {
        label: "Mon portefeuille",
        icon: HiOutlineCurrencyDollar,
    },
    "mentoring/*": {
        label: "Mentorat",
        icon: HiOutlineUser,
    },
    "notifications/*": {
        label: "Notifications",
        icon: HiOutlineBell,
    },
    "settings/*": {
        label: "Paramètres",
        icon: HiOutlineCog,
    },
    "validation/*": {
        label: "Vérification",
        icon: HiOutlineUser,
    },
};

const MODULES_PAR_ROLE = {
    creative: [
        "profile",
        "projects/*",
        "donations/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
        "validation/*",
    ],
    donor: [
        "profile",
        "donations/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],
    investor: [
        "profile",
        "projects/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],
    mentor: [
        "profile",
        "mentoring/*",
        "notifications/*",
        "settings/*",
    ],
    organisation: [
        "profile",
        "projects/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],
    admin: [
        "profile",
        "projects/*",
        "donations/*",
        "wallet/*",
        "validation/*",
        "notifications/*",
        "settings/*",
    ],
    project_moderator: [],
};

function obtenirNom(user) {
    return (
        user?.full_name ||
        user?.fullName ||
        user?.nom_complet ||
        user?.nom ||
        user?.username ||
        user?.email ||
        "Utilisateur"
    );
}

function obtenirInitiales(user) {
    const nom = obtenirNom(user);

    try {
        return initiales(nom) || "UT";
    } catch {
        return "UT";
    }
}

export default function DashboardLayout() {
    const [sidebarOuverte, setSidebarOuverte] = useState(false);
    const [sidebarReduite, setSidebarReduite] = useState(false);

    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const role = normalizeRole(user);
    const configurationRole = role ? ROLES[role] : null;
    const base = configurationRole?.base || "/dashboard";

    const modules = MODULES_PAR_ROLE[role] || [];

    const items = [
        {
            label:
                role === "project_moderator"
                    ? "Modération des projets"
                    : "Vue d’ensemble",
            to: base,
            icon:
                role === "project_moderator"
                    ? HiOutlineFolder
                    : HiOutlineViewGrid,
            end: true,
        },
        ...modules
            .filter((module) => MODULES[module])
            .map((module) => ({
                label: MODULES[module].label,
                to: `${base}/${module.replace(/\/\*$/, "")}`,
                icon: MODULES[module].icon,
            })),
    ];

    const handleLogout = async () => {
        try {
            await logout();
            setSidebarOuverte(false);
            navigate("/", { replace: true });
        } catch (error) {
            console.error("Erreur lors de la déconnexion :", error);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Chargement de votre espace...
                    </p>
                </div>
            </div>
        );
    }

    if (!user) {
        navigate("/auth/login", { replace: true });
        return null;
    }

    return (
        <div className="talenta-account min-h-screen">
            {/* Arrière-plan mobile */}
            {sidebarOuverte && (
                <button
                    type="button"
                    aria-label="Fermer le menu"
                    onClick={() => setSidebarOuverte(false)}
                    className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
                />
            )}

            {/* Barre latérale */}
            <aside
                className={[
                    "talenta-account__rail fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200",
                    "bg-white motion-safe:transition-[translate,width] duration-200 dark:border-slate-800 dark:bg-slate-900",
                    sidebarReduite ? "w-20" : "w-72",
                    sidebarOuverte
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0",
                ].join(" ")}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
                    <Logo />

                    <button
                        type="button"
                        aria-label="Fermer la barre latérale"
                        onClick={() => setSidebarOuverte(false)}
                        className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
                    >
                        <HiOutlineX className="h-5 w-5" />
                    </button>
                </div>

                {/* Profil utilisateur */}
                <div className="border-b border-slate-200 p-4 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        {user?.avatar ? (
                            <img
                                src={user.avatar}
                                alt="Photo de profil"
                                className="h-11 w-11 shrink-0 rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                                {obtenirInitiales(user)}
                            </div>
                        )}

                        {!sidebarReduite && (
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    {obtenirNom(user)}
                                </p>
                                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                    {configurationRole?.label || role || "Membre"}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Navigation */}
                <nav aria-label="Navigation de l’espace personnel" className="flex-1 space-y-1 overflow-y-auto p-3">
                    {!sidebarReduite && (
                        <p className="px-3 pb-2 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Mon espace
                        </p>
                    )}

                    {items.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end || false}
                                onClick={() => setSidebarOuverte(false)}
                                title={sidebarReduite ? item.label : undefined}
                                className={({ isActive }) =>
                                    [
                                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                                        sidebarReduite ? "justify-center" : "",
                                        isActive
                                            ? "font-semibold"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800",
                                    ].join(" ")
                                }
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                {!sidebarReduite && <span>{item.label}</span>}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Actions de la barre latérale */}
                <div className="space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
                    <button
                        type="button"
                        onClick={() => setSidebarReduite((value) => !value)}
                        className="hidden w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:flex"
                    >
                        {sidebarReduite ? (
                            <HiOutlineChevronRight className="h-5 w-5" />
                        ) : (
                            <>
                                <HiOutlineChevronLeft className="h-5 w-5" />
                                <span>Réduire le menu</span>
                            </>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className={[
                            "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium",
                            "text-red-600 transition-colors hover:bg-red-50",
                            "dark:text-red-400 dark:hover:bg-red-950/40",
                            sidebarReduite ? "justify-center" : "",
                        ].join(" ")}
                    >
                        <HiOutlineLogout className="h-5 w-5 shrink-0" />
                        {!sidebarReduite && <span>Déconnexion</span>}
                    </button>
                </div>
            </aside>

            {/* Contenu principal */}
            <div
                className={[
                    "min-h-screen min-w-0 motion-safe:transition-[margin] duration-200",
                    sidebarReduite ? "lg:ml-20" : "lg:ml-72",
                ].join(" ")}
            >
                {/* En-tête */}
                <header className="talenta-account__top sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            aria-label="Ouvrir le menu"
                            onClick={() => setSidebarOuverte(true)}
                            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
                        >
                            <HiOutlineMenu className="h-6 w-6" />
                        </button>

                        <div className="hidden sm:block">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                SEN TALENTA
                            </p>
                            <p className="text-sm font-semibold">
                                {role === "project_moderator"
                                    ? "Modération des projets"
                                    : "Espace personnel"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />

                        <Link
                            to="/"
                            className="hidden rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 sm:inline-flex"
                        >
                            Retour au site
                        </Link>

                        <Link
                            to={
                                role === "project_moderator"
                                    ? base
                                    : `${base}/profile`
                            }
                            aria-label={
                                role === "project_moderator"
                                    ? "Modération des projets"
                                    : "Mon profil"
                            }
                            className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                        >
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt=""
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                obtenirInitiales(user)
                            )}
                        </Link>
                    </div>
                </header>

                {/* Pages du dashboard */}
                <main className="talenta-account__content talenta-tisse min-h-[calc(100vh-4rem)] min-w-0 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

                <footer className="border-t border-slate-200 px-6 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    © {new Date().getFullYear()} SEN TALENTA — Propulser les talents artistiques et culturels.
                </footer>
            </div>
        </div>
);
}
