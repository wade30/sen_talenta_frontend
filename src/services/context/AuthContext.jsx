
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    authAPI,
    saveUser,
} from "@/services/api/services.js";

import {
    getAccessToken,
    clearAccessToken,
    refreshAccessToken,
    SESSION_EXPIRED_EVENT,
} from "@/services/api/api.js";

const AuthContext = createContext(null);

function normalizeRole(user) {
    return String(
        user?.account_type ?? user?.role ?? ""
    )
        .trim()
        .toLowerCase();
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    const synchronizeUser = useCallback((currentUser) => {
        const nextUser = currentUser || null;

        setUser(nextUser);
        setIsAuthenticated(Boolean(nextUser));
        saveUser(nextUser);
    }, []);

    useEffect(() => {
        let active = true;

        const initializeSession = async () => {
            try {
                // Un profil conservé localement ne prouve pas qu'une
                // session est encore valide.
                if (!getAccessToken()) {
                    await refreshAccessToken();
                }

                const currentUser = await authAPI.getProfile();

                if (active) {
                    synchronizeUser(currentUser);
                }
            } catch {
                clearAccessToken();

                if (active) {
                    synchronizeUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        const handleSessionExpired = () => {
            clearAccessToken();

            if (active) {
                synchronizeUser(null);
                setLoading(false);
            }
        };

        window.addEventListener(
            SESSION_EXPIRED_EVENT,
            handleSessionExpired
        );

        initializeSession();

        return () => {
            active = false;

            window.removeEventListener(
                SESSION_EXPIRED_EVENT,
                handleSessionExpired
            );
        };
    }, [synchronizeUser]);

    const login = useCallback(
        async (credentials) => {
            setLoading(true);

            try {
                const data = await authAPI.login(credentials);

                // Certains backends déposent le cookie HttpOnly à la
                // connexion et ne retournent pas l'access token.
                if (!getAccessToken()) {
                    await refreshAccessToken();
                }

                const currentUser =
                    data?.user ??
                    data?.profile ??
                    (await authAPI.getProfile());

                synchronizeUser(currentUser);

                return data;
            } catch (error) {
                clearAccessToken();
                synchronizeUser(null);
                throw error;
            } finally {
                setLoading(false);
            }
        },
        [synchronizeUser]
    );

    const register = useCallback(async (userData) => {
        // L'inscription ne connecte pas automatiquement l'utilisateur.
        return authAPI.register(userData);
    }, []);

    const logout = useCallback(async () => {
        try {
            await authAPI.logout();
        } finally {
            // La session locale est nettoyée même si l'API est indisponible.
            clearAccessToken();
            synchronizeUser(null);
        }
    }, [synchronizeUser]);

    const updateUser = useCallback(
        (updatedFields) => {
            if (!user) return;

            const nextUser = {
                ...user,
                ...updatedFields,
            };

            saveUser(nextUser);
            setUser(nextUser);
            setIsAuthenticated(true);
        },
        [user]
    );

    const accountType = normalizeRole(user);

    const isProjectHolder = [
        "project_holder",
        "artist",
        "artiste",
    ].includes(accountType);

    const isBacker = [
        "backer",
        "investor",
        "investisseur",
    ].includes(accountType);

    const isCoach = [
        "coach",
        "mentor",
    ].includes(accountType);

    const isAdmin =
        accountType === "admin" ||
        user?.is_staff === true ||
        user?.is_superuser === true;

    const value = useMemo(
        () => ({
            user,
            isAuthenticated,
            loading,
            login,
            register,
            logout,
            updateUser,
            isProjectHolder,
            isBacker,
            isCoach,
            isAdmin,
        }),
        [
            user,
            isAuthenticated,
            loading,
            login,
            register,
            logout,
            updateUser,
            isProjectHolder,
            isBacker,
            isCoach,
            isAdmin,
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuthContext doit être utilisé dans un AuthProvider."
        );
    }

    return context;
}

export const useAuth = useAuthContext;

export default AuthContext;
