import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    HiOutlineBuildingLibrary,
    HiOutlineBuildingOffice,
    HiOutlineClipboardDocumentList,
    HiOutlineRocketLaunch,
    HiOutlineCreditCard,
    HiOutlineBell,
    HiOutlineCog6Tooth,
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
    HiOutlineGlobeAlt,
    HiOutlineXMark,
    HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

import { useAuth } from "@/services/hooks/useAuth";

const NAV_ITEMS = [
    {
        label: "Vue d'ensemble",
        path: "/dashboard/organisation",
        icon: HiOutlineBuildingLibrary,
        end: true,
    },
    {
        label: "Profil de la structure",
        path: "/dashboard/organisation/profile",
        icon: HiOutlineBuildingOffice,
    },
    {
        label: "Programmes et projets",
        path: "/dashboard/organisation/projects",
        icon: HiOutlineClipboardDocumentList,
    },
    {
        label: "Campagnes et levées de fonds",
        path: "/dashboard/organisation/campaigns",
        icon: HiOutlineRocketLaunch,
    },
    {
        label: "Trésorerie et portefeuille",
        path: "/dashboard/organisation/wallet",
        icon: HiOutlineCreditCard,
    },
    {
        label: "Notifications",
        path: "/dashboard/organisation/notifications",
        icon: HiOutlineBell,
    },
    {
        label: "Paramètres",
        path: "/dashboard/organisation/settings",
        icon: HiOutlineCog6Tooth,
    },
];

function getInitials(user) {
    const name =
        user?.full_name ||
        user?.fullName ||
        user?.name ||
        [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
        user?.email ||
        "Investisseur";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");
}

export default function InvestorLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const auth = useAuth();
    const user = auth?.user;
    const navigate = useNavigate();

    const logout = auth?.deconnexion || auth?.logout;

    const displayName =
        user?.full_name ||
        user?.fullName ||
        user?.name ||
        [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
        "Investisseur";

    const email = user?.email || "";
    const initials = getInitials(user);

    const handleLogout = async () => {
        if (typeof logout !== "function") {
            console.error(
                "La fonction de déconnexion n'est pas disponible dans AuthContext."
            );
            return;
        }

        try {
            await logout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Erreur lors de la déconnexion :", error);
        }
    };

    const renderNavigation = (mobile = false) => (
        <nav className="space-y-1.5">
            {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
                <NavLink
                    key={path}
                    to={path}
                    end={end}
                    onClick={() => {
                        if (mobile) setIsMobileMenuOpen(false);
                    }}
                    title={!mobile && !isSidebarOpen ? label : undefined}
                    className={({ isActive }) =>
                        [
                            "flex items-center gap-3 rounded-xl px-3 py-3",
                            "text-sm font-semibold transition-all duration-200",
                            isActive
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-300",
                            !mobile && !isSidebarOpen
                                ? "justify-center"
                                : "",
                        ].join(" ")
                    }
                >
                    <Icon className="h-5 w-5 shrink-0" />

                    {(mobile || isSidebarOpen) && (
                        <span className="min-w-0 truncate">{label}</span>
                    )}
                </NavLink>
            ))}
        </nav>
    );

    const renderSidebar = (mobile = false) => (
        <div className="flex h-full flex-col bg-white dark:bg-slate-900">
            <div className="flex h-20 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
                <Link
                    to="/dashboard/organisation"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-w-0 items-center gap-3"
                >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-black text-white">
                        S
                    </span>

                    {(mobile || isSidebarOpen) && (
                        <span className="min-w-0">
                            <span className="block truncate text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                                SEN TALENTA
                            </span>
                            <span className="block text-xs font-semibold text-blue-600 dark:text-blue-400">
                                Espace investisseur
                            </span>
                        </span>
                    )}
                </Link>

                {mobile ? (
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-label="Fermer le menu"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <HiOutlineXMark className="h-5 w-5" />
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() =>
                            setIsSidebarOpen((previous) => !previous)
                        }
                        aria-label={
                            isSidebarOpen
                                ? "Réduire la barre latérale"
                                : "Agrandir la barre latérale"
                        }
                        className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800 lg:inline-flex"
                    >
                        {isSidebarOpen ? (
                            <HiOutlineChevronLeft className="h-5 w-5" />
                        ) : (
                            <HiOutlineChevronRight className="h-5 w-5" />
                        )}
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-6">
                {(mobile || isSidebarOpen) && (
                    <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                        Navigation
                    </p>
                )}

                {renderNavigation(mobile)}
            </div>

            <div className="border-t border-slate-200 p-3 dark:border-slate-800">
                <div
                    className={`flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60 ${
    !mobile && !isSidebarOpen ? "justify-center" : ""
}`}
                >
                    {user?.avatar ? (
                        <img
                            src={user.avatar}
                            alt={`Photo de profil de ${displayName}`}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                            {initials}
                        </div>
                    )}

                    {(mobile || isSidebarOpen) && (
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                                {displayName}
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                {email || "Compte investisseur"}
                            </p>
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    title={!mobile && !isSidebarOpen ? "Déconnexion" : undefined}
                    className={`mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30 ${
    !mobile && !isSidebarOpen ? "justify-center" : ""
}`}
                >
                    <HiOutlineArrowRightOnRectangle className="h-5 w-5 shrink-0" />
                    {(mobile || isSidebarOpen) && <span>Déconnexion</span>}
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-800 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
            {/* Navigation mobile */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Fermer le menu"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="absolute inset-0 bg-slate-950/50"
                    />

                    <aside className="absolute inset-y-0 left-0 w-[min(20rem,85vw)] shadow-2xl">
                        {renderSidebar(true)}
                    </aside>
                </div>
            )}

            {/* Barre latérale desktop */}
            <aside
                className={`sticky top-0 hidden h-screen shrink-0 border-r border-slate-200 transition-[width] duration-300 dark:border-slate-800 lg:block ${
    isSidebarOpen ? "w-72" : "w-20"
}`}
            >
                {renderSidebar(false)}
            </aside>

            {/* Contenu principal */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(true)}
                            aria-label="Ouvrir le menu"
                            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
                        >
                            <HiOutlineBuildingLibrary className="h-6 w-6" />
                        </button>

                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                                Tableau de bord investisseur
                            </h1>
                            <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                                Gérez vos projets, investissements et finances
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-300"
                    >
                        <HiOutlineGlobeAlt className="h-5 w-5" />
                        <span className="hidden sm:inline">Voir le site</span>
                    </Link>
                </header>

                <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

                <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    SEN TALENTA · Espace investisseur
                </footer>
            </div>
        </div>
    );
}
