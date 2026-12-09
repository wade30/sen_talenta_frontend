
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { normalizeRole } from "../config/roles.js";

export default function RoleBasedRoute({
                                           userRole,
                                           allowedRoles = [],
                                           isLoading = false,
                                           redirectTo = "/403",
                                       }) {
    const location = useLocation();

    if (isLoading) {
        return (
            <div
                className="grid min-h-screen place-items-center bg-slate-50 dark:bg-slate-950"
                role="status"
                aria-live="polite"
            >
                <div className="text-center">
                    <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Vérification de votre session…
                    </p>
                </div>
            </div>
        );
    }

    const currentRole = normalizeRole(userRole);

    if (!currentRole) {
        return (
            <Navigate
                to="/auth/login"
                state={{ from: location }}
                replace
            />
        );
    }

    const roles = Array.isArray(allowedRoles)
        ? allowedRoles
        : [allowedRoles];

    const normalizedAllowedRoles = roles
        .map(normalizeRole)
        .filter(Boolean);

    if (!normalizedAllowedRoles.includes(currentRole)) {
        return <Navigate to={redirectTo} replace />;
    }

    return <Outlet />;
}
