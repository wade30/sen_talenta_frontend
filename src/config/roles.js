
/**
 * Rôles de la plateforme SEN TALENTA.
 * Les clés sont les rôles canoniques du frontend.
 */

export const ROLES = {
    creative: {
        id: "creative",
        label: "Artiste / porteur de projet",
        base: "/dashboard/creative",
        kyc: true,
    },

    donor: {
        id: "donor",
        label: "Citoyen / diaspora",
        base: "/dashboard/donor",
        kyc: false,
    },

    investor: {
        id: "investor",
        label: "Investisseur",
        base: "/dashboard/investor",
        kyc: true,
    },

    mentor: {
        id: "mentor",
        label: "Coach / mentor",
        base: "/dashboard/mentor",
        kyc: false,
    },

    organization: {
        id: "organization",
        label: "Organisation",
        base: "/dashboard/organisation",
        kyc: true,
    },

    admin: {
        id: "admin",
        label: "Admin NAATANGUE IN",
        base: "/dashboard/admin",
        kyc: true,
    },

    project_moderator: {
        id: "project_moderator",
        label: "Modérateur de projets",
        base: "/dashboard/moderator",
        kyc: false,
    },
};

export const ROLE_LIST = Object.values(ROLES);

/**
 * Correspondance entre les valeurs backend et les rôles frontend.
 */
const ROLE_ALIASES = {
    creative: "creative",
    artiste: "creative",
    artist: "creative",
    project_holder: "creative",
    projectholder: "creative",
    porteur_de_projet: "creative",

    user: "donor",
    donor: "donor",
    backer: "donor",
    citoyen: "donor",
    contributeur: "donor",

    investor: "investor",
    investisseur: "investor",

    mentor: "mentor",
    coach: "mentor",

    organization: "organization",
    organisation: "organization",

    admin: "admin",
    administrator: "admin",

    project_moderator: "project_moderator",
    projectmoderator: "project_moderator",
    moderator: "project_moderator",
    moderateur_projet: "project_moderator",
};

/**
 * Normalise un rôle ou un objet utilisateur.
 *
 * Exemples :
 * normalizeRole("PROJECT_HOLDER")
 * normalizeRole({ account_type: "BACKER" })
 * normalizeRole({ role: "INVESTOR" })
 */

export function normalizeRole(value) {
    if (typeof value === "string") {
        const normalized = value
            .trim()
            .toLowerCase()
            .replace(/[\s-]+/g, "_");

        return ROLE_ALIASES[normalized] ?? null;
    }

    if (!value || typeof value !== "object") {
        return null;
    }

    // Vérifier les propriétés contenant réellement un rôle.
    const candidates = [
        value.account_type,
        value.role,
        value.user_type,
        value.accountType,
    ];

    for (const candidate of candidates) {
        if (typeof candidate !== "string" || !candidate.trim()) {
            continue;
        }

        const normalized = candidate
            .trim()
            .toLowerCase()
            .replace(/[\s-]+/g, "_");

        const role = ROLE_ALIASES[normalized];

        if (role) {
            return role;
        }
    }

    return null;
}

/**
 * Renvoie le chemin du tableau de bord correspondant au rôle.
 */
export const dashboardPathFor = (role) => {
    const normalizedRole = normalizeRole(role);

    if (!normalizedRole || !ROLES[normalizedRole]) {
        return "/403";
    }

    return ROLES[normalizedRole].base;
};

/**
 * Renvoie le libellé du rôle.
 */
export const roleLabel = (role) => {
    const normalizedRole = normalizeRole(role);

    return normalizedRole && ROLES[normalizedRole]
        ? ROLES[normalizedRole].label
        : "Membre";
};

/**
 * Rôles autorisés lors de l'inscription publique.
 * Le rôle admin ne doit jamais être attribué par le formulaire.
 */
export const ROLES_INSCRIPTION = [
    "creative",
    "donor",
    "investor",
    "mentor",
    "organization",
];

/**
 * Actions sensibles nécessitant un second facteur.
 * Le backend doit également appliquer ces contrôles.
 */
export const ACTIONS_2FA = [
    "login:admin",
    "wallet:withdraw",
    "payment:sensitive",
];

export const requires2FAForLogin = (role) =>
    normalizeRole(role) === "admin";

/**
 * Renvoie le chemin du profil de l'utilisateur connecté.
 */
export const profilePathFor = (user) => {
    const normalizedRole = normalizeRole(user);

    if (!normalizedRole || !ROLES[normalizedRole]) {
        return "/403";
    }

    return `${ROLES[normalizedRole].base}/profile`;
};
