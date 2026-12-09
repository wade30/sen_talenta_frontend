// Données de démonstration (mode pilote). Fictives : elles disparaissent dès que l'API DRF est branchée
// (VITE_USE_MOCK=false). Les formes d'objets reflètent les sérialiseurs prévus côté Django.
const jours = (n) => new Date(Date.now() + n * 86_400_000).toISOString();

export const PROJETS_DATA = [
    {
        id: 'p-001', slug: 'album-fadioum-sessions', titre: 'Fadioum Sessions — premier album live',
        porteur: { id: 't-001', nom: 'Mame Diarra Sène', ville: 'Foundiougne' },
        secteur: 'musique', ville: 'Foundiougne', region: 'Fatick', image: '/img/photos/projet-keur-maya.jpg',
        resume: "Enregistrer en public un album de hip-hop en wolof et en sérère avec huit musiciens du Saloum.",
        description: "Un album enregistré en condition live à Foundiougne, mixé à Dakar, avec une tournée de restitution dans trois villes du Sine-Saloum. Chaque musicien est rémunéré ; les bénéfices alimentent un fonds de studio local.",
        objectif: 4_500_000, collecte: 3_120_000, contributeurs: 214, fin: jours(19), statut: 'publie', phase: 'financement', vedette: true,
        jalons: [
            { id: 'j1', titre: 'Location du studio et captation', montant: 1_500_000, etat: 'libere' },
            { id: 'j2', titre: 'Mixage et mastering', montant: 1_200_000, etat: 'en_attente' },
            { id: 'j3', titre: 'Pressage et tournée de restitution', montant: 1_800_000, etat: 'en_attente' },
        ],
        contreparties: [
            { seuil: 5_000, titre: 'Remerciement public et téléchargement de l’album' },
            { seuil: 25_000, titre: 'Place à la soirée de lancement' },
            { seuil: 100_000, titre: 'Nom au générique et vinyle dédicacé' },
        ],
    },
    {
        id: 'p-002', slug: 'tisser-lavenir-bogolan', titre: 'Tisser l’avenir — collection capsule en bogolan',
        porteur: { id: 't-002', nom: 'Aminata Cissé', ville: 'Thiès' },
        secteur: 'mode', ville: 'Thiès', region: 'Thiès', image: '/img/photos/projet-teranga-wear.jpg',
        resume: "Une collection de douze pièces teintes à la main avec un collectif d’artisanes de Thiès.",
        description: "Du coton filé localement, teint à la boue et aux plantes, coupé et cousu dans l’atelier du collectif. Les fonds financent les matières premières, un atelier partagé et un défilé à Dakar.",
        objectif: 2_800_000, collecte: 2_800_000, contributeurs: 167, fin: jours(6), statut: 'publie', phase: 'financement', vedette: true,
        jalons: [
            { id: 'j1', titre: 'Matières premières et teintures', montant: 1_000_000, etat: 'libere' },
            { id: 'j2', titre: 'Aménagement de l’atelier partagé', montant: 900_000, etat: 'libere' },
            { id: 'j3', titre: 'Défilé de présentation à Dakar', montant: 900_000, etat: 'en_attente' },
        ],
        contreparties: [{ seuil: 10_000, titre: 'Carte postale illustrée et suivi de fabrication' }, { seuil: 60_000, titre: 'Foulard de la collection' }],
    },
    {
        id: 'p-003', slug: 'les-gardiens-du-delta', titre: 'Les Gardiens du Delta — court-métrage documentaire',
        porteur: { id: 't-003', nom: 'Ibrahima Ndiaye', ville: 'Saint-Louis' },
        secteur: 'audiovisuel', ville: 'Saint-Louis', region: 'Saint-Louis', image: '/img/photos/projet-racines.jpg',
        resume: "Vingt-six minutes auprès des pêcheurs de Guet Ndar face à la montée de la mer.",
        description: "Tournage sur quatre mois, équipe locale, montage et étalonnage à Saint-Louis. Diffusion prévue en projection plein air dans les quartiers filmés, puis en festival.",
        objectif: 6_000_000, collecte: 1_380_000, contributeurs: 91, fin: jours(33), statut: 'publie', phase: 'financement', vedette: true,
        jalons: [
            { id: 'j1', titre: 'Repérages et tournage', montant: 3_000_000, etat: 'en_attente' },
            { id: 'j2', titre: 'Montage, son et étalonnage', montant: 2_000_000, etat: 'en_attente' },
            { id: 'j3', titre: 'Projections de quartier', montant: 1_000_000, etat: 'en_attente' },
        ],
        contreparties: [{ seuil: 5_000, titre: 'Lien de visionnage en avant-première' }, { seuil: 50_000, titre: 'Invitation à la projection de Guet Ndar' }],
    },
    {
        id: 'p-004', slug: 'murs-de-medina', titre: 'Murs de Médina — fresque collective',
        porteur: { id: 't-004', nom: 'Collectif Teranga Color', ville: 'Dakar' },
        secteur: 'arts-visuels', ville: 'Dakar', region: 'Dakar', image: '/img/photos/projet-couleurs-fleuve.jpg',
        resume: "Dix artistes peignent la mémoire de la Médina sur les murs de trois rues.",
        description: "Peinture murale en plein quartier, avec ateliers pour les jeunes riverains. Les habitants valident chaque maquette en réunion publique.",
        objectif: 3_200_000, collecte: 960_000, contributeurs: 78, fin: jours(41), statut: 'publie', phase: 'financement',
        jalons: [{ id: 'j1', titre: 'Peinture et matériel', montant: 2_000_000, etat: 'en_attente' }, { id: 'j2', titre: 'Ateliers jeunesse', montant: 1_200_000, etat: 'en_attente' }],
        contreparties: [{ seuil: 5_000, titre: 'Votre nom sur le mur des soutiens' }],
    },
    {
        id: 'p-005', slug: 'baobab-fm-podcast', titre: 'Baobab Stories — podcast en six langues nationales',
        porteur: { id: 't-005', nom: 'Fatou Binetou Faye', ville: 'Mbour' },
        secteur: 'contenu', ville: 'Mbour', region: 'Thiès', image: '/img/photos/projet-afrogame.jpg',
        resume: "Contes et récits d’aînés enregistrés puis diffusés en wolof, pulaar, sérère, diola, mandinka et français.",
        description: "Un studio mobile pour collecter les récits dans les villages, une équipe de traducteurs et une diffusion gratuite sur radio communautaire et en ligne.",
        objectif: 1_800_000, collecte: 1_410_000, contributeurs: 132, fin: jours(12), statut: 'publie', phase: 'financement',
        jalons: [{ id: 'j1', titre: 'Studio mobile', montant: 800_000, etat: 'libere' }, { id: 'j2', titre: 'Collecte et traduction', montant: 1_000_000, etat: 'en_attente' }],
        contreparties: [{ seuil: 3_000, titre: 'Épisode dédié à votre village' }],
    },
    {
        id: 'p-006', slug: 'festival-saloum-vibes', titre: 'Saloum Vibes — festival de musiques urbaines',
        porteur: { id: 't-006', nom: 'Foundiougne Hip Hop', ville: 'Foundiougne' },
        secteur: 'evenementiel', ville: 'Foundiougne', region: 'Fatick', image: '/img/photos/projet-sunu-art.jpg',
        resume: "Trois jours de concerts, battles et ateliers sur les rives du Saloum.",
        description: "Scène sur l’eau, ateliers de production musicale, battle de danse et marché d’artisans. Les recettes de billetterie reviennent au fonds d’amorçage des artistes programmés.",
        objectif: 5_200_000, collecte: 640_000, contributeurs: 54, fin: jours(58), statut: 'publie', phase: 'financement',
        jalons: [{ id: 'j1', titre: 'Scène, son et sécurité', montant: 3_000_000, etat: 'en_attente' }, { id: 'j2', titre: 'Cachets et hébergement des artistes', montant: 2_200_000, etat: 'en_attente' }],
        contreparties: [{ seuil: 10_000, titre: 'Pass journée' }, { seuil: 25_000, titre: 'Pass trois jours' }],
    },
];

export const PROJETS_PAR_ID = Object.fromEntries(PROJETS_DATA.map((p) => [p.id, p]));

export const MENTORS = [
    { id: 'm-01', nom: 'Awa Diouf', specialite: 'Production musicale et droits d’auteur', ville: 'Dakar', langues: ['Français', 'Wolof'], creneaux: [1, 3, 5] },
    { id: 'm-02', nom: 'Cheikh Tidiane Mbaye', specialite: 'Budget, trésorerie et dossier de financement', ville: 'Mbour', langues: ['Français', 'Wolof', 'Anglais'], creneaux: [2, 4] },
    { id: 'm-03', nom: 'Khady Sow', specialite: 'Mode : sourcing, prix de revient, distribution', ville: 'Thiès', langues: ['Français', 'Pulaar'], creneaux: [1, 2, 6] },
    { id: 'm-04', nom: 'Moussa Kane', specialite: 'Production audiovisuelle et festivals', ville: 'Saint-Louis', langues: ['Français', 'Anglais'], creneaux: [3, 5] },
];

export const FORMATIONS = [
    { id: 'f-01', titre: 'Bâtir le budget d’un projet créatif', format: 'Atelier en ligne', duree: '3 séances', niveau: 'Débutant' },
    { id: 'f-02', titre: 'Droits d’auteur et contrats en Afrique de l’Ouest', format: 'Cours + études de cas', duree: '4 séances', niveau: 'Intermédiaire' },
    { id: 'f-03', titre: 'Raconter son projet : vidéo, texte, contreparties', format: 'Atelier pratique', duree: '2 séances', niveau: 'Débutant' },
    { id: 'f-04', titre: 'Comprendre l’investissement et le retour de valeur', format: 'Parcours investisseur', duree: '3 séances', niveau: 'Tous niveaux' },
];

export const STATS_PUBLIQUES = [
    { cle: 'projets', valeur: 6, label: 'projets en démonstration' },
    { cle: 'secteurs', valeur: 6, label: 'secteurs créatifs couverts' },
    { cle: 'passerelles', valeur: 4, label: 'moyens de paiement prévus' },
    { cle: 'jalons', valeur: 100, suffixe: ' %', label: 'des fonds libérés par jalons' },
];
