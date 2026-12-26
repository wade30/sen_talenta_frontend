import  { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    HiOutlineChartBar,
    HiOutlineUsers,
    HiOutlineFolder,
    HiOutlineFlag,
    HiOutlineCurrencyDollar,
    HiOutlineMenuAlt2,
    HiOutlineX,
    HiOutlineLogout,
    HiOutlineGlobeAlt,
    HiOutlineShieldCheck,
} from "react-icons/hi";

import { useAuth } from "@/services/hooks/useAuth.js";

const NAV_ITEMS = [
    {
        label: "Vue d'ensemble",
        path: "/dashboard/admin",
        icon: HiOutlineChartBar,
        end: true,
    },
    {
        label: "Mon profil",
        path: "/dashboard/admin/profile",
        icon: HiOutlineUsers,
    },
    {
        label: "Comptes et rôles",
        path: "/dashboard/admin/users",
        icon: HiOutlineUsers,
    },
    {
        label: "Validation des projets",
        path: "/dashboard/admin/projects",
        icon: HiOutlineFolder,
    },
    {
        label: "Campagnes et levées de fonds",
        path: "/dashboard/admin/campaigns",
        icon: HiOutlineFlag,
    },
    {
        label: "Contributions",
        path: "/dashboard/admin/contributions",
        icon: HiOutlineCurrencyDollar,
    },
    {
        label: "Porteurs à orienter",
        path: "/dashboard/admin/holders",
        icon: HiOutlineUsers,
    },
    {
        label: "Analyses",
        path: "/dashboard/admin/analytics",
        icon: HiOutlineChartBar,
    },
];

function getInitials(user) {
    const fullName =
        user?.full_name ||
        user?.fullName ||
        user?.name ||
        [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
        user?.email ||
        "Admin";

    return fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");
}

export default function AdminLayout() {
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
        "Administrateur";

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
        <nav className="space-y-1">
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
                            "group flex items-center gap-3 rounded-xl px-3 py-3",
                            "text-sm font-medium transition-colors duration-200",
                            isActive
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-600 hover:bg-blue-50 hover:text-blue-700",
                            !mobile && !isSidebarOpen
                                ? "justify-center"
                                : "",
                        ].join(" ")
                    }
                >
                    <Icon className="h-5 w-5 shrink-0" />
                    {(mobile || isSidebarOpen) && (
                        <span className="min-w-0">{label}</span>
                    )}
                </NavLink>
            ))}
        </nav>
    );

    const sidebarContent = (mobile = false) => (
        <div className="flex h-full flex-col bg-white">
            <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
                <Link
                    to="/dashboard/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-w-0 items-center gap-3"
                >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                        <HiOutlineShieldCheck className="h-6 w-6" />
                    </span>

                    {(mobile || isSidebarOpen) && (
                        <span className="min-w-0">
                            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                                SEN TALENTA
                            </span>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-blue-600">
                                Administration
                            </span>
                        </span>
                    )}
                </Link>

                {mobile && (
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-label="Fermer le menu"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <HiOutlineX className="h-5 w-5" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-6">
                {(mobile || isSidebarOpen) && (
                    <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                        Menu principal
                    </p>
                )}

                {renderNavigation(mobile)}
            </div>

            <div className="border-t border-slate-100 p-3">
                <div
                    className={`flex items-center gap-3 rounded-xl bg-slate-50 p-3 ${
    !mobile && !isSidebarOpen ? "justify-center" : ""
}`}
                >
                    {user?.avatar ? (
                        <img
                            src={user.avatar}
                            alt="Avatar"
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                            {initials}
                        </div>
                    )}

                    {(mobile || isSidebarOpen) && (
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-slate-800">
                                {displayName}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                                {email || "Compte administrateur"}
                            </p>
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    title={!mobile && !isSidebarOpen ? "Déconnexion" : undefined}
                    className={`mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 ${
    !mobile && !isSidebarOpen ? "justify-center" : ""
}`}
                >
                    <HiOutlineLogout className="h-5 w-5 shrink-0" />
                    {(mobile || isSidebarOpen) && <span>Déconnexion</span>}
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Menu mobile */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Fermer le menu"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="absolute inset-0 bg-slate-950/40"
                    />

                    <aside className="absolute inset-y-0 left-0 w-[min(20rem,85vw)] shadow-2xl">
                        {sidebarContent(true)}
                    </aside>
                </div>
            )}

            <div className="flex min-h-screen">
                {/* Barre latérale desktop */}
                <aside
                    className={`sticky top-0 hidden h-screen shrink-0 border-r border-slate-200 transition-[width] duration-300 lg:block ${
    isSidebarOpen ? "w-72" : "w-20"
}`}
                >
                    {sidebarContent(false)}
                </aside>

                {/* Contenu principal */}
                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(true)}
                                aria-label="Ouvrir le menu"
                                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
                            >
                                <HiOutlineMenuAlt2 className="h-6 w-6" />
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setIsSidebarOpen((previous) => !previous)
                                }
                                aria-label={
                                    isSidebarOpen
                                        ? "Réduire le menu latéral"
                                        : "Agrandir le menu latéral"
                                }
                                className="hidden rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:inline-flex"
                            >
                                <HiOutlineMenuAlt2 className="h-5 w-5" />
                            </button>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-slate-900 sm:text-base">
                                    Console d'administration
                                </p>
                                <p className="hidden text-xs text-slate-500 sm:block">
                                    Gestion de la plateforme SEN TALENTA
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                            <HiOutlineGlobeAlt className="h-5 w-5" />
                            <span className="hidden sm:inline">
                                Voir le site
                            </span>
                        </Link>
                    </header>

                    <main className="talenta-admin__content talenta-tisse flex-1 p-4 sm:p-6 lg:p-8">
                        <Outlet />
                    </main>

                    <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-500">
                        SEN TALENTA · Administration
                    </footer>
                </div>
            </div>
        </div>
    );
}
