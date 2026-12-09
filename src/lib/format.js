const nf = new Intl.NumberFormat('fr-FR');

/** 3000000 -> "3 000 000 FCFA" (espace insécable fine côté Intl). */
export const fcfa = (n = 0) => `${nf.format(Math.round(Number(n) || 0))} FCFA`;
export const nombre = (n = 0) => nf.format(Math.round(Number(n) || 0));
export const compact = (n = 0) =>
    new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 }).format(Number(n) || 0);

export const pct = (valeur, objectif) => (objectif > 0 ? Math.min(100, Math.round((valeur / objectif) * 100)) : 0);

export const dateLongue = (d) =>
    d ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d)) : '—';
export const dateHeure = (d) =>
    d ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(d)) : '—';

export const joursRestants = (fin) => {
    const ms = new Date(fin).getTime() - Date.now();
    return Math.max(0, Math.ceil(ms / 86_400_000));
};
export const libelleDelai = (fin) => {
    const j = joursRestants(fin);
    if (j === 0) return 'Dernier jour';
    return j === 1 ? '1 jour restant' : `${j} jours restants`;
};
export const initiales = (nom = '') =>
    nom.split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m[0]?.toUpperCase()).join('') || 'ST';
