// Passerelles actuellement acceptées par l'API backend.
export const PAYMENT_GATEWAYS = {
    PAYDUNYA: 'paydunya',
};

export const PROVIDERS = [
    { id: 'wave', label: 'Wave', type: 'mobile', couleur: 'sky', aide: 'Vous validez le paiement dans votre application Wave.', telephone: true },
    { id: 'orange_money', label: 'Orange Money', type: 'mobile', couleur: 'orange', aide: 'Composez le code reçu par SMS pour confirmer.', telephone: true },
    { id: 'free_money', label: 'Free Money', type: 'mobile', couleur: 'rose', aide: 'Confirmez la demande sur votre téléphone.', telephone: true },
    { id: PAYMENT_GATEWAYS.PAYDUNYA, label: 'PayDunya', type: 'gateway', couleur: 'blue', aide: 'Paiement réel via PayDunya, compatible avec les opérateurs mobiles et la carte bancaire.', telephone: true },
];
export const providerLabel = (id) => PROVIDERS.find((p) => p.id === id)?.label ?? id;

export const DEVISE = 'XOF';
export const MONTANT_MIN = 1000;
export const MONTANT_MAX = 2_000_000;
export const MONTANTS_RAPIDES = [2000, 5000, 10000, 25000, 50000];

// Numéros sénégalais : 77, 78, 76, 70, 75 + 7 chiffres (avec ou sans +221).
export const TEL_SN = /^(?:\+?221)?\s?(7[05678])\s?\d{3}\s?\d{2}\s?\d{2}$/;
