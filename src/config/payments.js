// Passerelles actuellement acceptées par l'API backend.
export const PAYMENT_GATEWAYS = {
    PAYDUNYA: 'paydunya',
};

export const PROVIDERS = [
    { id: 'wave', label: 'Wave', type: 'mobile', couleur: 'sky', icone: '/img/payments/wave.png', aide: 'Vous validez le paiement dans votre application Wave.', telephone: true },
    { id: 'orange_money', label: 'Orange Money', type: 'mobile', couleur: 'orange', icone: '/img/payments/om.png', aide: 'Composez le code reçu par SMS pour confirmer.', telephone: true },
    { id: 'free_money', label: 'Mixx by Yas', type: 'mobile', couleur: 'rose', icone: '/img/payments/mixx.webp', aide: 'Anciennement Free Money. Confirmez sur votre téléphone.', telephone: true },
    { id: PAYMENT_GATEWAYS.PAYDUNYA, label: 'PayDunya', type: 'gateway', couleur: 'blue', icone: '/img/payments/paydunya.png', aide: 'Paiement réel via PayDunya, compatible avec les opérateurs mobiles et la carte bancaire.', telephone: true },
];
export const providerLabel = (id) => PROVIDERS.find((p) => p.id === id)?.label ?? id;

// Cartes bancaires affichées comme moyens acceptés par PayDunya.
export const CARTES = [
    { label: 'Visa', icone: '/img/payments/visa.png' },
    { label: 'Mastercard', icone: '/img/payments/mastercard.png' },
];

export const DEVISE = 'XOF';
export const MONTANT_MIN = 1000;
export const MONTANT_MAX = 2_000_000;
export const MONTANTS_RAPIDES = [2000, 5000, 10000, 25000, 50000];

// Numéros sénégalais : 77, 78, 76, 70, 75 + 7 chiffres (avec ou sans +221).
export const TEL_SN = /^(?:\+?221)?\s?(7[05678])\s?\d{3}\s?\d{2}\s?\d{2}$/;
