// Données de démonstration (mode pilote) pour les pages Opportunités et Academy.
// Les organismes sont fictifs. Les dates sont relatives à aujourd'hui : aucune offre n'est jamais « expirée ».
const jours = (n) => new Date(Date.now() + n * 86_400_000).toISOString();
export const joursRestants = (iso) => Math.ceil((new Date(iso) - Date.now()) / 86_400_000);
export const jourCourt = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

export const TYPES_OPPORTUNITE = [
    ['appel', 'Appel à projets', 'bissap'], ['financement', 'Financement', 'succes'], ['residence', 'Résidence', 'atlantique'],
    ['concours', 'Concours', 'alerte'], ['formation', 'Formation', 'soleil'], ['emploi', 'Emploi et stage', 'neutre'],
];
export const DOMAINES = ['Musique', 'Cinéma et audiovisuel', 'Mode et design', 'Arts visuels', 'Danse', 'Patrimoine et artisanat', 'Jeux vidéo', 'Édition et littérature'];

export const OPPORTUNITES = [
    { id: 'o-01', image: '/img/photos/opp-appel.jpg', titre: 'Fonds de soutien aux industries créatives', type: 'appel', organisme: 'Fonds Culture Sahel', pays: 'Sénégal', domaine: 'Musique', limite: jours(12), montant: 8_000_000, resume: 'Soutien aux projets innovants portés par des artistes et des structures culturelles.' },
    { id: 'o-02', image: '/img/photos/opp-financement.jpg', titre: 'Diaspora Creative Fund', type: 'financement', organisme: 'Réseau Diaspora Créative', pays: 'Afrique', domaine: 'Cinéma et audiovisuel', limite: jours(41), montant: 15_000_000, resume: 'Financement de projets culturels portés par de jeunes talents africains.' },
    { id: 'o-03', image: '/img/photos/opp-residence.jpg', titre: 'Résidence artistique de Saint-Louis', type: 'residence', organisme: 'Atelier du Fleuve', pays: 'Sénégal', domaine: 'Arts visuels', limite: jours(33), montant: 0, resume: 'Deux mois de résidence : atelier, hébergement et mentorat pour des créateurs en arts visuels.' },
    { id: 'o-04', image: '/img/photos/opp-concours.jpg', titre: 'Concours jeunes créateurs', type: 'concours', organisme: 'Alliance des jeunes créateurs', pays: 'Afrique de l’Ouest', domaine: 'Mode et design', limite: jours(22), montant: 2_000_000, resume: 'Concours ouvert aux 18-35 ans en musique, mode et arts visuels.' },
    { id: 'o-05', image: '/img/photos/opp-formation.jpg', titre: 'Formation en gestion de projet culturel', type: 'formation', organisme: 'SEN TALENTA Academy', pays: 'En ligne', domaine: 'Patrimoine et artisanat', limite: jours(9), montant: 0, resume: 'Formation gratuite pour artistes et managers culturels.' },
    { id: 'o-06', image: '/img/photos/opp-emploi.jpg', titre: 'Stage en communication culturelle', type: 'emploi', organisme: 'Collectif Africultures Dakar', pays: 'Sénégal', domaine: 'Édition et littérature', limite: jours(27), montant: 0, resume: 'Stage de six mois pour jeunes diplômés en communication et événements culturels.' },
    { id: 'o-07', image: '/img/photos/projet-sunu-art.jpg', titre: 'Appel à projets : danse et patrimoine vivant', type: 'appel', organisme: 'Fonds Culture Sahel', pays: 'Sénégal', domaine: 'Danse', limite: jours(58), montant: 5_000_000, resume: 'Création et transmission de chorégraphies inspirées des traditions locales.' },
    { id: 'o-08', image: '/img/photos/projet-afrogame.jpg', titre: 'Bourse de développement de jeux vidéo', type: 'appel', organisme: 'Studio Teranga Lab', pays: 'Afrique', domaine: 'Jeux vidéo', limite: jours(75), montant: 3_500_000, resume: 'Soutien au prototypage de jeux inspirés des cultures africaines.' },
];

export const DOMAINES_FORMATION = ['Musique', 'Cinéma', 'Arts visuels', 'Mode', 'Danse', 'Entrepreneuriat', 'Autre'];
export const NIVEAUX = ['Débutant', 'Intermédiaire', 'Avancé'];
export const FORMATS = [['en_ligne', 'En ligne'], ['presentiel', 'Présentiel'], ['hybride', 'Hybride']];

export const COURS = [
    { id: 'c-01', image: '/img/photos/cours-musique.jpg', titre: 'Production musicale moderne en Afrique', domaine: 'Musique', niveau: 'Débutant', format: 'en_ligne', duree: '4 h 30', formateur: 'Cheikh Mbaye', prix: 0 },
    { id: 'c-02', image: '/img/photos/cours-cinema.jpg', titre: 'Réalisation de court-métrage avec un smartphone', domaine: 'Cinéma', niveau: 'Débutant', format: 'en_ligne', duree: '3 h', formateur: 'Awa Sarr', prix: 0 },
    { id: 'c-03', image: '/img/photos/cours-entrepreneuriat.jpg', titre: 'Construire et financer un projet culturel', domaine: 'Entrepreneuriat', niveau: 'Intermédiaire', format: 'hybride', duree: '5 h', formateur: 'Fatou Ndiaye', prix: 15_000 },
    { id: 'c-04', image: '/img/photos/cours-mode.jpg', titre: 'Création de marque de mode africaine', domaine: 'Mode', niveau: 'Intermédiaire', format: 'presentiel', duree: '4 h', formateur: 'Mariama Ba', prix: 10_000 },
    { id: 'c-05', image: '/img/photos/cours-arts.jpg', titre: 'Arts visuels et identité africaine', domaine: 'Arts visuels', niveau: 'Débutant', format: 'en_ligne', duree: '3 h 30', formateur: 'Ibrahima Sow', prix: 0 },
    { id: 'c-06', image: '/img/photos/cours-danse.jpg', titre: 'Chorégraphie et mise en scène', domaine: 'Danse', niveau: 'Intermédiaire', format: 'presentiel', duree: '4 h', formateur: 'Cheikh Kane', prix: 0 },
    { id: 'c-07', image: '/img/photos/cours-gestion.jpg', titre: 'Gestion de projet culturel', domaine: 'Entrepreneuriat', niveau: 'Intermédiaire', format: 'en_ligne', duree: '3 h', formateur: 'Ndeye Sarr', prix: 0 },
    { id: 'c-08', image: '/img/photos/cours-marketing.jpg', titre: 'Marketing digital pour artistes africains', domaine: 'Autre', niveau: 'Intermédiaire', format: 'en_ligne', duree: '4 h 30', formateur: 'Moussa Diop', prix: 10_000 },
];

export const WEBINAIRES = [
    { id: 'w-1', titre: 'Le business model canvas pour les projets culturels', intervenant: 'Awa Sarr', dans: 2, heure: '16 h – 17 h 30', direct: true },
    { id: 'w-2', titre: 'Stratégies de financement des industries créatives', intervenant: 'Moussa Diop', dans: 6, heure: '16 h – 17 h 30', direct: false },
    { id: 'w-3', titre: 'Marketing digital pour artistes', intervenant: 'Fatou Ndiaye', dans: 10, heure: '16 h – 17 h 30', direct: false },
];
