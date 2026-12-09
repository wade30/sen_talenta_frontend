# SEN TALENTA — version 4 (alignement visuel sur la présentation V1)

- **Charte** (`src/index.css`) : la palette primaire passe du bleu-vert à l'orange de la présentation, les gris deviennent des neutres chauds. Pour revenir en arrière, restaurer les blocs `--color-slate-*` et `--color-blue-*`.
- **Logo** (`components/ui/Logo.jsx`, `public/img/logo-afrique.png`) : carte d'Afrique de la présentation, nom sur deux lignes.
- **Photos** (`public/img/photos/`, `public/img/avatars/`) : recadrées depuis les diapositives de la présentation (visuels générés par l'équipe). 8 photos de projets, 7 bannières, 4 avatars. À remplacer par des photos libres de droits ou réelles avant publication.
- **Accueil** : Hero de la maquette (titre, recherche globale, deux boutons, photo), bande des cinq accès, « Projets à la une » sur 4 colonnes.
- **Carte projet** : porteur avec avatar et ville, compteur de contributeurs, jauge conservée.
- **Cartes Academy et Opportunités** : image de la présentation sur chaque carte (pastilles incrustées effacées), avatars des formateurs ; talents et formations de l'accueil, portfolio : mêmes images.
- **Bandeaux photo** : Projets (avec chiffres), Opportunités, Academy, tableau de bord (talent et admin), accompagnement.

---

# SEN TALENTA — changements de la version 3

Appliqués sur la v2 pour rapprocher le frontend de la présentation technique V1, de la fiche technique et du compte rendu de réunion.

## Ajouts et modifications
- **Navigation** (`components/layouts/Navbar/liens.js`, `index.jsx`) : Projets, Talents, Academy, Opportunités, Accompagnement, Offres + bouton « Je porte un projet ».
- **Accueil** (`pages/Home/Piliers.jsx`, `index.jsx`) : bande des cinq accès sous le Hero (Formations, Projets, Opportunités, Accompagnement, Financements).
- **Projets** (`pages/Projects/index.jsx`, `lib/etape.js`, `services/api/projectService.js`) : filtres latéraux (domaine, étape, région), vue Grille / Liste, compteur, tout dans l'URL.
- **Opportunités** (`pages/Opportunities/index.jsx`) : types, prochaines échéances, filtres, décompte « J-n ».
- **Academy** (`pages/Training/index.jsx`) : domaines, niveau, format, tarif, prochains webinaires.
- **Tableau de bord** (`pages/Dashboard/Overview/index.jsx`) : bandeau « Bonjour {prénom} » avec progression du compte, 4 cartes (soutiens, solde, rendez-vous, formations), colonne latérale (prochains rendez-vous, formations recommandées, opportunités pour vous). La logique par rôle est conservée.
- **Accompagnement** (`pages/Dashboard/Mentoring/index.jsx`) : bandeau, parcours en 4 étapes (Structurer, Valider, Financer, Développer), tâches d'accompagnement cochables, mentor suggéré et prochain rendez-vous. La réservation de créneaux est conservée.
- **Composants partagés** : `PanneauFiltres`, `BandeauPage`, `PaginationSimple`, hook `useFiltresUrl`, données `data/offres.js`.

## Supprimés (devenus inutiles)
17 anciens sous-composants de `pages/Opportunities/` et `pages/Training/` (Hero, SearchBar, Filters, Categories, Grid, Pagination, CTA, Card, Details).

## À savoir
- Les données d'opportunités et de formations sont des exemples de démonstration (organismes fictifs).
- Les pages de détail `/opportunities/:id` et `/training/:id` ne lisent pas encore ces données.
- Le projet n'a pas pu être compilé lors de ces modifications : lancez `npm install` puis `npm run dev` et signalez toute erreur.
