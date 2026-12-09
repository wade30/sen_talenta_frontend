// Hygiène des entrées côté client (la validation de référence reste côté DRF).
// React échappe déjà le contenu rendu ; on nettoie en plus ce qui est envoyé ou affiché via liens.

/** Retire les balises HTML et les caractères de contrôle d'un texte libre. */
export const nettoyerTexte = (v = '') =>
    String(v).replace(/<[^>]*>/g, '').split('').filter((c) => { const k = c.charCodeAt(0); return k > 31 || k === 9 || k === 10 || k === 13; }).join('').trim();

/** N'autorise que http(s) pour les liens saisis par les utilisateurs (bloque javascript:, data:). */
export const lienSur = (url = '') => {
    try {
        const u = new URL(url, window.location.origin);
        return ['http:', 'https:'].includes(u.protocol) ? u.toString() : '#';
    } catch {
        return '#';
    }
};

/** Score 0–4 : longueur, casse, chiffres, symboles. */
export const forceMotDePasse = (mdp = '') => {
    let s = 0;
    if (mdp.length >= 10) s++;
    if (/[a-z]/.test(mdp) && /[A-Z]/.test(mdp)) s++;
    if (/\d/.test(mdp)) s++;
    if (/[^A-Za-z0-9]/.test(mdp)) s++;
    return s;
};
export const FORCE_LABELS = ['Trop faible', 'Faible', 'Moyen', 'Solide', 'Très solide'];

export const masquerTelephone = (t = '') => t.replace(/(\d{2})\d+(\d{2})$/, '$1 ••• •• $2');
export const masquerEmail = (e = '') => e.replace(/^(.{2}).*(@.*)$/, '$1•••$2');
