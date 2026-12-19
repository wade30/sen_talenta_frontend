// Identité de la plateforme — source unique pour le nom, les promesses et les partenaires du projet.
export const BRAND = {
    name: 'SEN TALENTA',
    short: 'TALENTA',
    tagline: "Construire l'écosystème, structurer les projets, préparer l'investissement.",
    promise: 'Les talents créatifs africains ont des projets. Finançons-les ensemble.',
    // Compte rendu de réunion : IMPACT NAATANGUE et Foundiougne Hip Hop portent le projet.
    porteurs: ['IMPACT NAATANGUE', 'Foundiougne Hip Hop'],
    ecosysteme: 'NAATANGUE IN',
    financeur: { nom: 'FDUC', montant: 3_000_000, devise: 'FCFA' },
    contact: { email: 'contact@sentalenta.org', telephone: '+221 33 000 00 00', ville: 'Foundiougne, Sénégal' },
    reunions: 'Chaque mardi, 45 min à 1 h',
};

export const SECTEURS = [
    { id: 'musique', label: 'Musique', couleur: 'violet' },
    { id: 'audiovisuel', label: 'Audiovisuel', couleur: 'blue' },
    { id: 'mode', label: 'Mode', couleur: 'amber' },
    { id: 'arts-visuels', label: 'Arts visuels', couleur: 'rose' },
    { id: 'contenu', label: 'Création de contenu', couleur: 'sky' },
    { id: 'evenementiel', label: 'Événementiel', couleur: 'emerald' },
];
export const secteurLabel = (id) => SECTEURS.find((s) => s.id === id)?.label ?? id;

// Les quatre étapes du parcours décrit dans la réunion : de la structuration au développement.
export const PARCOURS = [
    { id: 'structurer', titre: 'Structurer', texte: "Clarifier l'idée, le budget et l'équipe avec un coach avant toute levée de fonds." },
    { id: 'valider', titre: 'Valider', texte: "Un comité SENTALENTA examine le dossier\u00A0: identité vérifiée (KYC), budget, jalons." },
    { id: 'financer', titre: 'Financer', texte: 'La communauté et la diaspora contribuent. Les fonds sont tracés et libérés par jalons.' },
    { id: 'developper', titre: 'Développer', texte: "Suivi de la création de valeur et retour aux parties prenantes, avec visibilité sur chaque étape." },
];
