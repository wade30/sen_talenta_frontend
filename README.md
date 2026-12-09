# SEN TALENTA — Frontend

Plateforme de financement participatif et d'incubation des industries culturelles et créatives africaines.
Portée par IMPACT NAATANGUE et Foundiougne Hip Hop, dans l'écosystème NAATANGUE IN.

## Démarrer

```bash
npm install
cp .env.local.example .env.local.local
npm run dev        # http://localhost:5173
```

Tant que l'API Django REST Framework n'est pas livrée, `VITE_USE_MOCK=true` fait tourner toute l'application
sur des données de démonstration (mot de passe commun `Talenta2026!`, code OTP `123456`).
Pour brancher le back-end : `VITE_USE_MOCK=false` et `VITE_DEV_API_TARGET=http://localhost:8000`.

## Déploiement Docker

L'image Docker utilise `/api` comme URL d'API et Nginx relaie ces requêtes vers
`https://api-sentalenta.naatangue-impact.com`, ce qui évite les appels directs
du navigateur entre origines et leurs erreurs CORS. Pour utiliser un autre
backend, modifier l'hôte cible du proxy dans `nginx.conf` et conserver `/api`
comme URL d'API côté frontend.

## Ce que le projet reflète

| Source | Exigence | Où dans le code |
|---|---|---|
| Compte rendu §2 | Approche MVP | `src/config/features.js` (interrupteurs de fonctionnalités) |
| Compte rendu §3 | Identité africaine | `index.css` (palette), `public/img/*.svg` (motif wax local), `config/brand.js` |
| Compte rendu §4 | Modèle freemium | `pages/Pricing` |
| Compte rendu §5 | Parcours structuration → financement | `pages/Ecosystem`, `pages/Home/Parcours.jsx` |
| Compte rendu §6–7 | Collecte non ouverte tant que le cadre légal n'est pas validé | `BandeauPilote`, `FEATURES.collecteReelle` |
| Compte rendu §8–9 | Financement FDUC, porteurs du projet | `config/brand.js` |
| Fiche §3 | React Query, Axios + intercepteurs, React Hook Form + Zod, code splitting | `main.jsx`, `services/api/http.js`, `routes/AppRoutes.jsx` |
| Fiche §4.2 | Modules users, projects, campaigns, payments, coaching | `services/api/*Service.js` |
| Fiche §5.1 | JWT 15 min en mémoire, refresh en cookie HttpOnly, 2FA, RBAC | `http.js`, `AuthContext.jsx`, `RoleBasedRoute.jsx`, `OtpInput.jsx` |
| Fiche §5.2 | Aucune donnée de carte, jalons de déblocage | `pages/Contributions`, `pages/Project`, `pages/Trust` |

## Contrat attendu côté DRF (`/api/v1`)

`POST auth/login/` (→ `{access,user}` ou `{otp_required,otp_token}`), `POST auth/otp/verify/`, `POST auth/token/refresh/`
(cookie), `POST auth/logout/`, `POST auth/register/`, `GET users/me/`, `GET|POST projects/`, `POST projects/:id/submit/`,
`GET projects/review/` + `POST projects/:id/review/` (admin), `POST payments/checkout/`, `GET payments/:ref/status/`,
`GET wallet/` + `POST wallet/withdraw/` (OTP), `GET|POST coaching/sessions/`, `POST waitlist/`.
Les erreurs de validation suivent le format DRF `{champ: ["message"]}` et sont rattachées aux champs du formulaire.

## Structure

```
src/config/      marque, rôles, fonctionnalités MVP, passerelles de paiement
src/services/    http.js (JWT), *Service.js (réel + démo), contexte d'auth, store de contribution
src/components/ui/   Button, Field, Jauge, OtpInput, Badge, ProjetCard…
src/layouts/     PublicLayout, AuthLayout, DashboardShell (un gabarit pour les 6 rôles)
src/pages/       pages publiques, Auth, Dashboard (par module)
```

## Reste à faire avant la production

- Brancher l'API DRF et retirer `src/services/mock` et `src/data/catalog.js`.
- Intégrer Stripe Checkout (redirection) et les webhooks Wave / Orange Money / Free Money côté serveur.
- Définir le cadre juridique et les partenaires réglementés, puis passer `VITE_COLLECTE_REELLE=true`.
- Poser les en-têtes de sécurité (CSP, HSTS, X-Frame-Options) sur Nginx.
- Remplacer les visuels d'illustration par des photographies de créateurs africains (droits à obtenir).
- Pages secondaires (Programmes, Opportunités, Événements, Actualités, Communauté) : restylées mais encore alimentées
  par des données écrites en dur, à migrer vers l'API.
- Ajouter des tests (Vitest + Testing Library) sur le tunnel de contribution et la connexion.
