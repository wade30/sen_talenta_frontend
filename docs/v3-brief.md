# Brief V3 — refonte visuelle SEN TALENTA

## Objet
Refonte visuelle des pages intérieures pour aligner tout le site sur la home V3
« La maison des talents ». On ne refait pas la logique métier : on garde les
données, les hooks, les routes, les formulaires et les handlers. On refait la
mise en page, les surfaces, la typographie et le mouvement.

## Direction
Éditorial, chaleureux, artisanal. Crème chaude, vert forêt, terracotta, soleil.
Grands titres Fraunces, texte Archivo, étiquettes Space Mono. Cartes arrondies,
arches pour les portraits, photographie plein cadre, filets fins, numérotation
mono (01, 02…). Pas de dégradés violets, pas de bleu SaaS, pas d'emoji.

## Jetons (déjà globaux, ne pas redéfinir)
`--st-bg` crème · `--st-card` · `--st-ink` · `--st-muted` · `--st-line`
`--st-clay` · `--st-forest` · `--st-forest-deep` · `--st-terra` · `--st-sun`
`--st-on-forest` · `--st-radius`

Toujours écrire les couleurs avec ces variables :
`text-[var(--st-ink)]`, `border-[var(--st-line)]`, `bg-[var(--st-card)]`.

## Classes utilitaires disponibles (src/styles/v3.css)
- `.st-page` fond + couleur de la page (à mettre sur le conteneur racine de la page)
- `.st-shell` conteneur 80rem + gouttières
- `.st-kicker` étiquette mono majuscule ; `.st-num` chiffres mono
- `.st-forest` `.st-forest-deep` `.st-sun` `.st-terra` `.st-card` `.st-clay`
- `.st-arch` arche portrait, `.st-arch-sm` arche carte
- `.st-panel` carte bordée arrondie, `.st-lift` survol qui soulève, `.st-zoom` zoom photo au survol
- `.st-btn` + `.st-btn--terra|forest|sun|cream|outline|onforest|ink` + `.st-btn--sm`
- `.st-chip` pastille de filtre (`aria-pressed="true"` = actif)
- `.st-field` input/select
- `.st-meter` jauge (enfant `<span style={{width}} />`)
- `.st-prose` texte long éditorial (h2/h3/ul/li/a/blockquote stylés)
- `.st-veil` dégradé sombre pour poser du texte sur une photo
- `.st-rail` rail horizontal sans scrollbar
- `.st-rule` filet supérieur

## Composants partagés (ne pas modifier)
- `src/components/v3/PageHeader.jsx` — chapô de page :
  `<PageHeader kicker titre texte actions image imageAlt fil={[{label,to}]} meta stats tone="light|forest" />`
  `titre` accepte du JSX (mot en italique terracotta). `stats` = `[{valeur,label}]`.
- `src/components/v3/SectionIntro.jsx` — en-tête de section :
  `<SectionIntro kicker titre texte action titreId tone="light|forest|sun|terra" />`
- `src/components/v3/motion.js` — `revealGroup(delay, step)`, variantes `rise`,
  `riseSoft`, `pop`, `zoomIn`, `slideIn`, `fade`, `EASE`, `VIEWPORT`.
- `src/components/ui/Button.jsx` — boutons du site (variantes primaire, soleil,
  contour, discret, lien, fantome, danger).
- `src/components/ui/Jauge.jsx` — jauge de financement.
- `Logo`, `Navbar`, `Footer`, `PublicLayout` : déjà faits, ne pas y toucher.

## Mouvement
Chaque page doit être vivante mais sobre :
- chapô : `PageHeader` anime déjà.
- sections : `SectionIntro` anime déjà.
- listes/grilles : `<motion.ul {...revealGroup(0, 0.07)}>` + `<motion.li variants={rise}>`.
- images de tête : `zoomIn`. Chiffres clés : cascade.
- Toujours conditionner avec `const reduce = useReducedMotion()` :
  `{...(reduce ? {} : revealGroup())}`.
- `prefers-reduced-motion` doit tout figer (aucune information invisible).
- Survols uniquement via les classes `.st-lift`, `.st-zoom`, `.st-btn` (déjà
  limitées aux pointeurs fins). Ne pas ajouter `hover:` décoratif sur mobile.

## Règles de composition
- Une page = `.st-page` + `<PageHeader …/>` + des sections `.st-shell` avec
  `py-16 sm:py-20`, séparées par `SectionIntro` (filet + surtitre + titre).
- Les cartes : `rounded-[1.5rem]` à `[2rem]`, `ring-1 ring-[var(--st-line)]`,
  fond `var(--st-card)`, photo `object-cover`, méta en mono 10px majuscules.
- Les chiffres : `.chiffre` (Fraunces tabulaire) ou mono pour les étiquettes.
- Les listes de cartes : 1 col mobile, 2 col sm, 3 col lg (sauf portraits : 4 col).
- Maximum 80rem de large ; texte de corps max 2xl.
- Pas de bordure slate, pas de `bg-white`, pas de `text-slate-*` : tout passe
  par les variables `--st-*`.
- Mobile d'abord : aucune largeur fixe, `docW === vw` à 390.

## Contraintes
- Ne pas modifier : `src/pages/Home/**`, `src/components/v3/**`,
  `src/styles/v3.css`, `src/components/ui/Button.jsx`, `Logo`, `Navbar`,
  `Footer`, `PublicLayout`, `src/config/**`, les services API.
- Ne pas changer les textes de marque ni le logo.
- Ne pas ajouter de dépendance.
- Garder le français, les accents, les apostrophes typographiques.
- `npm run build` doit passer.
- Vérifier au navigateur (serveur dev `http://localhost:5173`, Playwright
  disponible dans `C:/Users/Ndiaye/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core`)
  à 1440 et 390 : pas de débordement horizontal, pas d'erreur console, textes lisibles.
- Le backend est absent : les erreurs `/api` sont normales. Les états de
  chargement/erreur/vide doivent rester propres et stylés V3.

## Exemples de référence
- `src/pages/Projects/index.jsx` : chapô, filtres, grille, états.
- `src/components/layouts/ProjetCard.jsx` : carte projet V3.
- `src/pages/Home/*.jsx` : rythme des sections, arches, manifeste.

## Statut (14 déc. 2026)

Périmètre public terminé et vérifié : 26 routes, 1440 et 390, dark et
reduced-motion, 0 erreur console, `docW === vw` partout.

Routes livrées : `/`, `/about`, `/projects`, `/projects/:id`,
`/projects/:id/contribute`, `/projets/deposer`, `/talents`, `/talents/:id`,
`/programs`, `/programs/:id`, `/opportunities`, `/opportunities/:id`,
`/training`, `/training/:id`, `/events`, `/events/:id`, `/news`, `/news/:id`,
`/ecosystem`, `/pricing`, `/trust`, `/community`, `/partners`, `/contact`,
`/search`, `/faq`, `/legal/*`, `/401`, `/403`, `/404`, `/500`,
`/auth/login`, `/auth/register`, `/auth/forgot-password`,
`/auth/reset-password`, `/auth/verify-email`.

Gabarits ajoutés pendant la passe : `src/pages/Errors/ErrorPage.jsx`,
`src/pages/Auth/FieldV3.jsx`. États « introuvable » alignés sur un même
rythme (kicker terracotta, titre Fraunces, 2 actions).

### Corrections du 14 décembre (retours propriétaire)
- Auth Login + Register : panneau gauche en motif wax (`.motif-wax` + voile
  forêt, arche wax pleine, bandes wax haut/bas), formulaire droit inchangé.
  L'aside est `lg:sticky lg:h-screen` et l'arche se masque sous 820 px de haut.
- Navigation d'accueil : liens affichés en ligne dès `lg` (1024 px), plus de
  repli en menu déroulant sur les largeurs intermédiaires. Le tiroir mobile
  reste sous `lg`. Liens inchangés (Projets, Talents, Academy, Opportunités,
  Accompagnement, Offres).
- Moyens de paiement : vraies marques dans `public/img/payments/` (Wave,
  Orange Money, Free, PayDunya, Visa, Mastercard) affichées dans le tunnel
  `/projects/:id/contribute`, la liste des cartes et le récapitulatif.

### Hors périmètre, phase 2
`/dashboard/**` (36 fichiers, 31 encore en palette V1, 6 layouts) : à refaire
quand l'API sera disponible, aucun écran connecté n'étant vérifiable sans
backend ni session. Ne pas styler ces pages à l'aveugle.

### Pièges connus
- `v3.css` est chargé après les utilities : `.st-field` écrase `pl-*`/`pr-*`,
  utiliser `!pl-10`, `!pr-11`.
- `pages/Auth/*/…Form.jsx` et `pages/Project/*.jsx` (hors `index.jsx`) sont
  du code mort, ne pas les réutiliser.
- `UI/Field.jsx` reste en classes slate : sur fond forêt, utiliser un champ
  natif `.st-field`.

