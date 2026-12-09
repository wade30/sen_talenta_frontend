// Base en mémoire (+ sessionStorage) pour le mode démonstration. NE SERT QU'EN MODE MOCK.
import { PROJETS_DATA } from '@/data/catalog.js';

const CLE = 'talenta.demo.db.v1';
export const MOT_DE_PASSE_DEMO = 'Talenta2026!';
export const CODE_OTP_DEMO = '123456';

const UTILISATEURS = [
    { id: 'u-creative', email: 'artiste@talenta.demo', nom: 'Mame Diarra Sène', role: 'creative', kyc: 'verifie', telephone: '77 123 45 67', deuxFacteurs: false },
    { id: 'u-donor', email: 'diaspora@talenta.demo', nom: 'Oumar Ba', role: 'donor', kyc: 'non_requis', telephone: '78 234 56 78', deuxFacteurs: false },
    { id: 'u-investor', email: 'investisseur@talenta.demo', nom: 'Sokhna Gaye', role: 'investor', kyc: 'en_cours', telephone: '76 345 67 89', deuxFacteurs: false },
    { id: 'u-mentor', email: 'coach@talenta.demo', nom: 'Awa Diouf', role: 'mentor', kyc: 'non_requis', telephone: '70 456 78 90', deuxFacteurs: false },
    { id: 'u-organization', email: 'asso@talenta.demo', nom: 'Foundiougne Hip Hop', role: 'organization', kyc: 'verifie', telephone: '75 567 89 01', deuxFacteurs: false },
    { id: 'u-admin', email: 'admin@talenta.demo', nom: 'Admin NAATANGUE IN', role: 'admin', kyc: 'verifie', telephone: '77 678 90 12', deuxFacteurs: true },
];

const initial = () => ({
    utilisateurs: UTILISATEURS,
    projets: PROJETS_DATA.map((p) => ({ ...p })),
    contributions: [
        { id: 'c-1001', projetId: 'p-001', userId: 'u-donor', montant: 25_000, moyen: 'wave', statut: 'confirme', date: new Date(Date.now() - 6 * 864e5).toISOString(), reference: 'TLN-8F2K19' },
        { id: 'c-1002', projetId: 'p-005', userId: 'u-donor', montant: 10_000, moyen: 'orange_money', statut: 'confirme', date: new Date(Date.now() - 20 * 864e5).toISOString(), reference: 'TLN-3Q7M44' },
    ],
    portefeuille: { solde: 1_500_000, enAttente: 640_000, mouvements: [
        { id: 'w-1', type: 'credit', libelle: 'Jalon 1 libéré — Fadioum Sessions', montant: 1_500_000, date: new Date(Date.now() - 12 * 864e5).toISOString() },
        { id: 'w-2', type: 'credit', libelle: 'Contributions en cours de sécurisation', montant: 640_000, date: new Date(Date.now() - 2 * 864e5).toISOString(), statut: 'en_attente' },
    ] },
    rendezVous: [],
    interets: [],
});

let cache = null;
export const db = () => {
    if (cache) return cache;
    try {
        const raw = sessionStorage.getItem(CLE);
        cache = raw ? JSON.parse(raw) : initial();
    } catch { cache = initial(); }
    return cache;
};
export const persister = () => { try { sessionStorage.setItem(CLE, JSON.stringify(cache)); } catch { /* quota */ } };
export const pause = (ms = 350) => new Promise((r) => setTimeout(r, ms + Math.random() * 200));
export const nouvelId = (p) => `${p}-${Math.random().toString(36).slice(2, 8)}`;
export const reference = () => 'TLN-' + Math.random().toString(36).slice(2, 8).toUpperCase();
