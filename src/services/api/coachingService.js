//import { http, choisir, ApiError } from './http.js';
import { db, persister, pause, nouvelId } from '../mock/db.js';
import { MENTORS, FORMATIONS } from '../../data/catalog.js';
import {choisir} from "@/services/api/api.js";

const data = (r) => r.data;

const reel = {
    mentors: () => http.get('/coaching/mentors/').then(data),
    formations: () => http.get('/coaching/courses/').then(data),
    mesRendezVous: () => http.get('/coaching/sessions/').then(data),
    reserver: (payload) => http.post('/coaching/sessions/', payload).then(data),
    annuler: (id) => http.delete(`/coaching/sessions/${id}/`).then(data),
};

const demo = {
    async mentors() { await pause(150); return MENTORS; },
    async formations() { await pause(150); return FORMATIONS; },
    async mesRendezVous() { await pause(150); return db().rendezVous; },
    async reserver({ mentorId, date, sujet }) {
        await pause(300);
        const d = db();
        if (d.rendezVous.some((r) => r.mentorId === mentorId && r.date === date)) throw new ApiError('Ce créneau vient d’être pris.', { status: 409 });
        const m = MENTORS.find((x) => x.id === mentorId);
        const rdv = { id: nouvelId('rdv'), mentorId, mentor: m?.nom, date, sujet, statut: 'confirme' };
        d.rendezVous.push(rdv); persister();
        return rdv;
    },
    async annuler(id) { await pause(150); const d = db(); d.rendezVous = d.rendezVous.filter((r) => r.id !== id); persister(); return { detail: 'ok' }; },
};

export const coachingService = choisir(reel, demo);
export default coachingService;
