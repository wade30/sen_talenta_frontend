// Brouillon de contribution (équivalent « panier de don » de la fiche, sans dépendance externe).
// Persisté en sessionStorage : on ne conserve que le montant et le moyen, jamais de donnée bancaire.
import { useSyncExternalStore } from 'react';

const CLE = 'talenta.contribution.brouillon';
const vide = { projetId: null, montant: 5000, moyen: 'wave', telephone: '' };
let etat = (() => { try { return { ...vide, ...JSON.parse(sessionStorage.getItem(CLE) || '{}') }; } catch { return vide; } })();
const abonnes = new Set();

const emettre = () => {
    try { sessionStorage.setItem(CLE, JSON.stringify({ projetId: etat.projetId, montant: etat.montant, moyen: etat.moyen })); } catch { /* ignore */ }
    abonnes.forEach((f) => f());
};

export const contributionStore = {
    get: () => etat,
    set: (patch) => { etat = { ...etat, ...patch }; emettre(); },
    reset: () => { etat = vide; emettre(); },
    subscribe: (f) => { abonnes.add(f); return () => abonnes.delete(f); },
};

export const useContribution = () => useSyncExternalStore(contributionStore.subscribe, contributionStore.get);
