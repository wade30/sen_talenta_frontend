
import api, {
    setAccessToken,
    setRefreshToken,
    clearAccessToken,
    getAccessToken,
} from "./api.js";

const USER_KEY = "sunutalent_user";

const unwrap = (response) => response.data;

const get = (url, params = {}, config = {}) =>
    api.get(url, { ...config, params }).then(unwrap);

const bodyConfig = (payload, config = {}) => {
    const requestConfig = { ...config };

    if (typeof FormData !== "undefined" && payload instanceof FormData) {
        requestConfig.headers = {
            ...requestConfig.headers,
            "Content-Type": "multipart/form-data",
        };
    }

    return requestConfig;
};

const post = (url, payload = {}, config = {}) =>
    api.post(url, payload, bodyConfig(payload, config)).then(unwrap);

const patch = (url, payload = {}, config = {}) =>
    api.patch(url, payload, bodyConfig(payload, config)).then(unwrap);

const put = (url, payload = {}, config = {}) =>
    api.put(url, payload, bodyConfig(payload, config)).then(unwrap);

const del = (url, config = {}) =>
    api.delete(url, config).then(unwrap);

function readStoredUser() {
    try {
        const raw = window.localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveUser(user) {
    try {
        if (user) {
            window.localStorage.setItem(USER_KEY, JSON.stringify(user));
        } else {
            window.localStorage.removeItem(USER_KEY);
        }
    } catch {
        // Le fonctionnement de l'authentification ne doit pas dépendre
        // de la disponibilité du stockage local.
    }
}

function extractAccessToken(data) {
    return (
        data?.tokens?.access ??
        data?.access ??
        data?.access_token ??
        data?.accessToken ??
        null
    );
}

function persistAuthResponse(data) {
    const access = extractAccessToken(data);
    const refresh =
        data?.tokens?.refresh ??
        data?.refresh ??
        data?.refresh_token ??
        null;

    if (access) setAccessToken(access);
    if (refresh) setRefreshToken(refresh);

    const user = data?.user ?? data?.profile ?? null;

    if (user) saveUser(user);

    return data;
}

export const authAPI = {
    register: async (payload) => {
        // L'inscription ne connecte pas automatiquement l'utilisateur.
        return post("auth/register/", payload, {
            skipAuthRefresh: true,
        });
    },

    login: async (credentials) => {
        const data = await post("auth/login/", credentials, {
            skipAuthRefresh: true,
        });

        return persistAuthResponse(data);
    },

    logout: async () => {
        try {
            return await post("auth/logout/", {}, {
                skipAuthRefresh: true,
            });
        } finally {
            clearAccessToken();
            saveUser(null);
        }
    },

    getProfile: async () => {
        const data = await get("users/me/");
        return data?.user ?? data?.profile ?? data;
    },

    updateProfile: async (payload) => {
        const data = await patch("users/me/", payload);
        const user = data?.user ?? data?.profile ?? data;

        saveUser(user);
        return user;
    },

    getCurrentUser: () => readStoredUser(),

    isAuthenticated: () => Boolean(getAccessToken()),

    verifyEmail: (payload) =>
        post("auth/verify-email/", payload, {
            skipAuthRefresh: true,
        }),

    verifyOTP: (payload) =>
        post("auth/verify-otp/", payload, {
            skipAuthRefresh: true,
        }),

    forgotPassword: (payload) =>
        post("auth/password/reset/", payload, {
            skipAuthRefresh: true,
        }),

    resetPassword: (payload) =>
        post("auth/password/reset/confirm/", payload, {
            skipAuthRefresh: true,
        }),
};

// Compatibilité avec les composants qui utilisent déjà ce nom.
// Il ne s'agit pas d'un fichier authService.js distinct.
export const authService = authAPI;

export const walletAPI = {
    getBalance: () => get("wallets/me/"),

    getTransactions: (type = "all", params = {}) =>
        get("wallets/me/transactions/", {
            ...params,
            ...(type !== "all" ? { type } : {}),
        }),

    getTransaction: (id) => get(`wallets/transactions/${id}/`),

    getWithdrawals: (params = {}) =>
        get("wallets/withdrawals/", params),

    getWithdrawal: (id) =>
        get(`wallets/withdrawals/${id}/`),

    createWithdrawal: (payload) =>
        post("wallets/withdrawals/", payload),

    cancelWithdrawal: (id) =>
        post(`wallets/withdrawals/${id}/cancel/`),
};

// list projects

export const projectAPI = {
    // Projets publics
    list: (params = {}) => get("projects/", params),
    getAll: (params = {}) => get("projects/", params),
    getById: (id) => get(`projects/${id}/`),

    getFeatured: (params = {}) =>
        get("projects/featured/", params),

    getStatistics: (id) =>
        get(`projects/${id}/statistics/`),

    like: (id) =>
        post(`projects/${id}/like/`, {}),

    // Projets du porteur connecté
    getMine: (params = {}) =>
        get("projects/me/", params),

    create: (payload) =>
        post("projects/me/", payload),

    getMineById: (id) =>
        get(`projects/me/${id}/`),

    update: (id, payload) =>
        patch(`projects/me/${id}/`, payload),

    replace: (id, payload) =>
        put(`projects/me/${id}/`, payload),

    delete: (id) =>
        del(`projects/me/${id}/`),

    // Soumission et retrait
    submit: (id, payload = { confirm: true }) =>
        post(`projects/${id}/submit/`, payload),

    withdraw: (id) =>
        post(`projects/${id}/withdraw/`, {}),

    // Administration
    adminList: (params = {}) =>
        get("projects/admin/", params),

    adminModerate: (id, payload) =>
        post(`projects/admin/${id}/moderate/`, payload),
};

export const projectHolderAPI = {
    // Profil du porteur connecté
    getMe: () => get("project-holders/me/"),

    create: (payload) =>
        post("project-holders/me/", payload),

    update: (payload) =>
        patch("project-holders/me/", payload),

    replace: (payload) =>
        put("project-holders/me/", payload),

    deactivate: () =>
        del("project-holders/me/"),

    // Vérification du profil
    submitVerification: (payload = {}) =>
        post("project-holders/me/submit-verification/", payload),

    // Profil public
    getPublicProfile: (profileId) =>
        get(`project-holders/${profileId}/`),

    // Administration
    adminList: (params = {}) =>
        get("project-holders/admin/", params),

    adminGetById: (profileId) =>
        get(`project-holders/admin/${profileId}/`),

    adminVerify: (profileId, payload) =>
        post(
            `project-holders/admin/${profileId}/verification/`,
            payload
        ),
};


const CAMPAIGNS_URL = "crowdfunding/campaigns/";

export const campaignAPI = {
    list: (params = {}) => get(CAMPAIGNS_URL, params),

    listPublic: (params = {}) =>
        get(`${CAMPAIGNS_URL}public/`, params),

    getById: (id) => get(`${CAMPAIGNS_URL}${id}/`),

    create: (payload) => post(CAMPAIGNS_URL, payload),

    update: (id, payload) =>
        patch(`${CAMPAIGNS_URL}${id}/`, payload),

    delete: (id) => del(`${CAMPAIGNS_URL}${id}/`),

    submit: (id, payload = {}) =>
        post(`${CAMPAIGNS_URL}${id}/submit/`, payload),

    pause: (id) => post(`${CAMPAIGNS_URL}${id}/pause/`),

    resume: (id) => post(`${CAMPAIGNS_URL}${id}/resume/`),

    getMine: (params = {}) =>
        get(`${CAMPAIGNS_URL}my-campaigns/`, params),
};

const CONTRIBUTIONS_URL = "contributions/";

export const donationAPI = {
    list: (params = {}) => get(CONTRIBUTIONS_URL, params),

    getById: (id) => get(`${CONTRIBUTIONS_URL}${id}/`),

    create: (payload) => post(CONTRIBUTIONS_URL, payload),

    getMine: (params = {}) =>
        get(`${CONTRIBUTIONS_URL}me/`, params),

    getByCampaign: (campaignId, params = {}) =>
        get(CONTRIBUTIONS_URL, {
            ...params,
            campaign: campaignId,
        }),

    getByStatus: (status, params = {}) =>
        get(CONTRIBUTIONS_URL, {
            ...params,
            status,
        }),

    adminList: (params = {}) =>
        get(`${CONTRIBUTIONS_URL}admin/`, params),
};

const normalizePaymentPayload = (payload = {}) => {
    const provider =
        payload.provider ??
        payload.moyen ??
        payload.gateway ??
        payload.prestataire ??
        null;

    const paymentMethod =
        payload.payment_method ??
        payload.paymentMethod ??
        payload.moyen ??
        provider;

    const customerPhone =
        payload.customer_phone ??
        payload.customerPhone ??
        payload.telephone ??
        payload.phone ??
        "";

    const customerEmail =
        payload.customer_email ??
        payload.customerEmail ??
        payload.email ??
        "";

    return {
        ...payload,
        provider,
        payment_method: paymentMethod,
        customer_phone: customerPhone,
        customer_email: customerEmail,
        payment_id: payload.payment_id ?? payload.paymentId ?? payload.id ?? null,
        contribution_id: payload.contribution_id ?? payload.contributionId ?? null,
    };
};

export const paymentAPI = {
    list: (params = {}) => get("payments/", params),

    getById: (id) => get(`payments/${id}/`),

    create: (payload = {}) => {
        const normalized = normalizePaymentPayload(payload);

        return post("payments/", {
            contribution: normalized.contribution ?? normalized.contribution_id,
            provider: normalized.provider,
            payment_method: normalized.payment_method,
            customer_phone: normalized.customer_phone,
            customer_email: normalized.customer_email,
            description: normalized.description ?? "",
        });
    },

    initiate: (payload = {}) => {
        const normalized = normalizePaymentPayload(payload);
        const paymentId = normalized.payment_id;

        if (!paymentId) {
            throw new Error(
                "Aucun payment_id fourni pour l'initialisation du paiement."
            );
        }

        const basePayload = {
            provider: normalized.provider,
            payment_method: normalized.payment_method,
            customer_phone: normalized.customer_phone,
            customer_email: normalized.customer_email,
        };

        return post(`payments/${paymentId}/initiate/`, {
            payment_id: paymentId,
            ...basePayload,
        });
    },

    getStatus: (id) => get(`payments/${id}/status/`),

    cancel: (id) => post(`payments/${id}/cancel/`),
};

export const adminAPI = {
    getDashboard: () => get("admin/dashboard/"),

    getUsers: (params = {}) => get("admin/users/", params),

    createUser: (payload) =>
        post("admin/users/", payload),

    updateUser: (id, payload) =>
        patch(`admin/users/${id}/`, payload),
};

export const interestAPI = {
    subscribe: (payload) => post("newsletter/subscribe/", payload),
};

const services = {
    authAPI,
    authService,
    walletAPI,
    projectAPI,
    projectHolderAPI,
    campaignAPI,
    donationAPI,
    paymentAPI,
    adminAPI,
    interestAPI,
};

export default services;
