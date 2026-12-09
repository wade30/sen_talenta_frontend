// Étape d'un projet pour les filtres de la page Projets (maquette V1, écran 2).
// Calculée à partir des données existantes : aucune modification du catalogue ni de l'API n'est nécessaire.
export const ETAPES = [
    { id: 'financement', label: 'En recherche de financement', ton: 'soleil' },
    { id: 'realisation', label: 'Objectif atteint, en réalisation', ton: 'succes' },
    { id: 'termine', label: 'Terminé', ton: 'neutre' },
];

export const etapeProjet = (p) => {
    if (new Date(p.fin) < new Date()) return p.collecte >= p.objectif ? 'termine' : 'financement';
    return p.collecte >= p.objectif ? 'realisation' : 'financement';
};
export const etapeInfo = (id) => ETAPES.find((e) => e.id === id) ?? ETAPES[0];

// Les 14 régions du Sénégal.
export const REGIONS = ['Dakar', 'Diourbel', 'Fatick', 'Kaffrine', 'Kaolack', 'Kédougou', 'Kolda', 'Louga', 'Matam', 'Saint-Louis', 'Sédhiou', 'Tambacounda', 'Thiès', 'Ziguinchor'];
