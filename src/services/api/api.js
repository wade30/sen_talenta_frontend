import axios from "axios";

const rawBaseUrl = import.meta.env.VITE_API_URL?.trim();

if (!rawBaseUrl && import.meta.env.PROD) {
    throw new Error(
        "[SEN TALENTA] VITE_API_URL doit être définie en production."
    );
}

const baseUrl =
    rawBaseUrl || "http://127.0.0.1:8000/api";

export const API_URL = `${baseUrl.replace(/\/+$/, "")}/`;

if (import.meta.env.DEV) {
    console.info("[SEN TALENTA] API configurée :", API_URL);
}

const USER_KEY = "sunutalent_user";
const LEGACY_ACCESS_TOKEN_KEY = "sunutalent_access_token";
const LEGACY_REFRESH_TOKEN_KEY = "sunutalent_refresh_token";

export const SESSION_EXPIRED_EVENT = "sen-talenta:session-expired";

let accessToken = null;
let refreshToken = null;
let refreshPromise = null;

const defaultConfig = {
    baseURL: API_URL,
    withCredentials: true,
    timeout: 20000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
};

export const api = axios.create(defaultConfig);

// Client distinct : évite de déclencher l'intercepteur 401
// pendant la tentative de renouvellement elle-même.
const refreshClient = axios.create(defaultConfig);

function getStorage() {
    try {
        if (typeof window === "undefined") return null;
        return window.localStorage;
    } catch {
        return null;
    }
}

function removeStoredItem(key) {
    try {
        getStorage()?.removeItem(key);
    } catch {
        // Le stockage local peut être indisponible.
    }
}

function emitSessionExpired() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
}

export const setAccessToken = (token) => {
    accessToken = token || null;
};

export const setRefreshToken = (token) => {
    refreshToken =
        typeof token === "string" && token.trim() ? token : null;
};

export const getAccessToken = () => accessToken;

export const clearAccessToken = () => {
    accessToken = null;
    refreshToken = null;

    // Nettoyage des anciennes clés utilisées par les versions précédentes.
    removeStoredItem(LEGACY_ACCESS_TOKEN_KEY);
    removeStoredItem(LEGACY_REFRESH_TOKEN_KEY);
    removeStoredItem(USER_KEY);
};

export const refreshAccessToken = async () => {
    if (refreshPromise) return refreshPromise;

    if (!refreshToken) {
        throw new Error("Aucun refresh token disponible.");
    }

    refreshPromise = (async () => {
        const response = await refreshClient.post(
            "auth/token/refresh/",
            { refresh: refreshToken }
        );

        const data = response.data;

        const newAccessToken = data?.access;
        const newRefreshToken = data?.refresh;

        if (
            typeof newAccessToken !== "string" ||
            !newAccessToken.trim()
        ) {
            throw new Error(
                "Le serveur n'a pas retourné de nouveau token d'accès."
            );
        }

        setAccessToken(newAccessToken);

        // SimpleJWT peut renvoyer un nouveau refresh token si
        // la rotation est activée. Sinon, on conserve l'ancien.
        if (typeof newRefreshToken === "string" && newRefreshToken.trim()) {
            setRefreshToken(newRefreshToken);
        }

        return newAccessToken;
    })();

    try {
        return await refreshPromise;
    } finally {
        refreshPromise = null;
    }
};

function isAuthEndpoint(url = "") {
    const path = url.toLowerCase().split("?")[0];

    return [
        "auth/login",
        "auth/register",
        "auth/logout",
        "auth/token/refresh",
        "auth/refresh",
        "token/refresh",
        "password/reset",
    ].some((endpoint) => path.includes(endpoint));
}

api.interceptors.request.use(
    (config) => {
        config.headers = config.headers || {};

        const token = getAccessToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            delete config.headers.Authorization;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            !originalRequest ||
            error.response?.status !== 401 ||
            originalRequest._retry ||
            originalRequest.skipAuthRefresh ||
            isAuthEndpoint(originalRequest.url)
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            const newToken = await refreshAccessToken();

            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${newToken}`;

            return api(originalRequest);
        } catch (refreshError) {
            clearAccessToken();
            emitSessionExpired();

            return Promise.reject(refreshError);
        }
    }
);

export const getApiError = (error) => {
    const data = error?.response?.data;

    if (typeof data?.detail === "string") return data.detail;
    if (typeof data?.message === "string") return data.message;
    if (typeof data?.error === "string") return data.error;

    if (data && typeof data === "object") {
        const messages = Object.entries(data).flatMap(([field, value]) => {
            const values = Array.isArray(value) ? value : [value];

            return values
                .filter((item) => typeof item === "string")
                .map((item) =>
                    field === "non_field_errors"
                        ? item
                        : `${field}: ${item}`
                );
        });

        if (messages.length) return messages.join("\n");
    }

    if (error?.code === "ECONNABORTED") {
        return "Le serveur met trop de temps à répondre. Réessaie.";
    }

    if (!error?.response) {
        return (
            "Impossible de joindre le serveur. Vérifie l'URL de l'API, " +
            "la connexion réseau et la configuration CORS."
        );
    }

    const status = error.response.status;

    if (status === 401) {
        return "Ta session a expiré. Reconnecte-toi.";
    }

    if (status === 403) {
        return "Tu n'es pas autorisé à effectuer cette action.";
    }

    if (status === 404) {
        return "La ressource demandée est introuvable.";
    }

    if (status >= 500) {
        return "Une erreur interne est survenue sur le serveur.";
    }

    return "Une erreur inattendue est survenue.";
};


export default api;
