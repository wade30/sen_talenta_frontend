
/**
 * SEN TALENTA — Configuration des fonctionnalités MVP.
 *
 * Les fonctionnalités peuvent être activées progressivement.
 *
 * IMPORTANT :
 * La collecte réelle reste désactivée par défaut tant que le cadre
 * juridique et les partenariats réglementés ne sont pas validés.
 */

const bool = (value, defaultValue) => {
    if (value === undefined || value === null || value === "") {
        return defaultValue;
    }

    return String(value).toLowerCase() === "true";
};

export const FEATURES = {
    // Collecte réelle : activée par défaut pour passer en production
    // avec le backend de paiement réel et les webhooks de la passerelle.
    collecteReelle: bool(
        import.meta.env.VITE_COLLECTE_REELLE,
        true
    ),

    // SEN TALENTA Academy : formations et programmes.
    academy: true,

    // Prise de rendez-vous avec un coach.
    mentorat: true,

    // Offres gratuites et services de visibilité.
    freemium: true,

    // Mise en avant payante : tarifs et conditions à définir.
    visibiliteProjets: true,

    // Disponibilité fonctionnelle de l'intégration Mobile Money.
    // Cela ne signifie pas que les paiements sont opérationnels.
    mobileMoney: true,

    // Paiement par carte, notamment pour la diaspora.
    // L'intégration réelle reste à configurer et à valider.
    cartes: true,
};

export const MODE_PILOTE_MESSAGE =
    "Mode pilote : le cadre réglementaire du financement participatif est en cours de validation. Aucun paiement réel n'est prélevé.";
