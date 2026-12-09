import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
    HiOutlineHeart,
    HiOutlineUser,
    HiOutlineDocumentText,
    HiOutlineCreditCard,
    HiOutlineBell,
    HiOutlineCog,
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
    HiOutlineGlobeAlt,
    HiOutlineMenu,
    HiOutlineX,
    HiOutlineLogout,
} from "react-icons/hi";

import { useAuth } from "@/services/hooks/useAuth.js";

const NAV_ITEMS = [
    {
        label: "Vue d'ensemble",
        path: "/dashboard/donor",
        icon: HiOutlineHeart,
        end: true,
    },
    {
        label: "Mon profil",
        path: "/dashboard/donor/profile",
        icon: HiOutlineUser,
    },
    {
        label: "Mes contributions",
        path: "/dashboard/donor/donations",
        icon: HiOutlineDocumentText,
    },
    {
        label: "Portefeuille",
        path: "/dashboard/donor/wallet",
        icon: HiOutlineCreditCard,
    },
    {
        label: "Notifications",
        path: "/dashboard/donor/notifications",
        icon: HiOutlineBell,
    },
    {
        label: "Paramètres",
        path: "/dashboard/donor/settings",
        icon: HiOutlineCog,
    },
];

function obtenirNom(user) {
    return (
        user?.full_name ||
        user?.nom_complet ||
        [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
        user?.nom ||
        user?.username ||
        user?.email ||
        "Mon compte"
    );
}

function obtenirInitiales(nom) {
    return nom
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((partie) => partie[0].toUpperCase())
        .join("") || "ST";
}

export default function DonorLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const auth = useAuth();
    const user = auth?.user;

    const nom = obtenirNom(user);
    const email = user?.email || "";

    const deconnexion = auth?.deconnexion || auth?.logout;

    async function handleLogout() {
        if (typeof deconnexion !== "function") return;

        await deconnexion();
    }

    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
            {/* Voile de fond sur mobile */}
            {isMobileMenuOpen && (
                <button
                    type="button"
                    aria-label="Fermer le menu"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="fixed inset-0 z-30 bg-slate-950/50 md:hidden"
                />
            )}

            {/* Barre latérale */}
            <aside
                className={[
                    "fixed inset-y-0 left-0 z-40 flex h-screen flex-col justify-between",
                    "border-r border-slate-200 bg-white p-4 shadow-sm transition-all duration-300",
                    "dark:border-slate-800 dark:bg-slate-900",
                    isSidebarOpen ? "w-64" : "w-20",
                    isMobileMenuOpen
                        ? "translate-x-0"
                        : "-translate-x-full md:translate-x-0",
                ].join(" ")}
            >
                <div>
                    <div className="mb-8 flex items-center justify-between gap-2 px-1">
                        <Link
                            to="/dashboard/donor"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="truncate text-lg font-black tracking-wide text-blue-700 dark:text-blue-400"
                        >
                            {isSidebarOpen ? (
                                <>
                                    SEN TALENTA
                                    <span className="mt-1 block text-xs font-medium tracking-normal text-slate-500 dark:text-slate-400">
                                        Espace donateur
                                    </span>
                                </>
                            ) : (
                                "ST"
                            )}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen((ouvert) => !ouvert)}
                            className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-700 dark:hover:bg-slate-800 md:inline-flex"
                            aria-label={
                                isSidebarOpen
                                    ? "Réduire la barre latérale"
                                    : "Agrandir la barre latérale"
                            }
                        >
                            {isSidebarOpen ? (
                                <HiOutlineChevronLeft size={18} />
                            ) : (
                                <HiOutlineChevronRight size={18} />
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
                            aria-label="Fermer le menu"
                        >
                            <HiOutlineX size={20} />
                        </button>
                    </div>

                    <nav
                        aria-label="Navigation de l'espace donateur"
                        className="max-h-[calc(100vh-190px)] space-y-1.5 overflow-y-auto pr-1"
                    >
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.end}
                                    title={!isSidebarOpen ? item.label : undefined}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        [
                                            "flex items-center gap-3 rounded-xl border px-3 py-3",
                                            "text-sm font-semibold transition-colors",
                                            isActive
                                                ? "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
                                                : "border-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
                                            !isSidebarOpen ? "justify-center" : "",
                                        ].join(" ")
                                    }
                                >
                                    <Icon size={20} className="shrink-0" />

                                    {isSidebarOpen && (
                                        <span className="truncate">
                                            {item.label}
                                        </span>
                                    )}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>

                {/* Profil connecté */}
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                    <div className="flex items-center gap-3 px-1">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            {obtenirInitiales(nom)}
                        </div>

                        {isSidebarOpen && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-bold">
                                    {nom}
                                </p>
                                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                    {email}
                                </p>
                            </div>
                        )}
                    </div>

                    {typeof deconnexion === "function" && (
                        <button
                            type="button"
                            onClick={handleLogout}
                            className={[
                                "mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-2.5",
                                "text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-700",
                                "dark:text-slate-400 dark:hover:bg-red-950/30 dark:hover:text-red-300",
                                !isSidebarOpen ? "justify-center" : "",
                            ].join(" ")}
                        >
                            <HiOutlineLogout size={20} />
                            {isSidebarOpen && "Déconnexion"}
                        </button>
                    )}
                </div>
            </aside>

            {/* Contenu principal */}
            <div
                className={[
                    "flex min-h-screen min-w-0 flex-1 flex-col transition-[margin] duration-300",
                    isSidebarOpen ? "md:ml-64" : "md:ml-20",
                ].join(" ")}
            >
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
                            aria-label="Ouvrir le menu"
                        >
                            <HiOutlineMenu size={22} />
                        </button>

                        <h1 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-sm">
                            Espace donateur et mécène
                        </h1>
                    </div>

                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-950/50 sm:text-sm"
                    >
                        <HiOutlineGlobeAlt size={18} />
                        <span className="hidden sm:inline">
                            Explorer les projets
                        </span>
                    </Link>
                </header>

                <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}