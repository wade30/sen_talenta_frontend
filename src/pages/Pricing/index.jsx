import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import { nettoyerTexte } from '@/lib/security.js';
import { HiOutlineCheck } from 'react-icons/hi';
import {interestAPI} from "@/services/api/services.js";

// Modèle Freemium (compte rendu §4). Aucun prix n'est affiché : les tarifs restent à définir.
const GRATUIT = ['Profil de talent et portfolio', 'Exploration de tous les projets', 'Parcours de structuration et ressources de l’Academy', 'Dépôt d’un dossier de projet pour validation', 'Reçus et historique de vos soutiens'];
const VALEUR = ['Mise en avant d’un projet sur la page d’accueil', 'Pack de visibilité (réseaux, infolettre, relais partenaires)', 'Accompagnement renforcé avec un coach dédié', 'Rapports détaillés sur les contributeurs'];

export default function Pricing() {
    const [service, setService] = useState('visibilite');
    const [email, setEmail] = useState('');
    const [envoi, setEnvoi] = useState(false);

    const soumettre = async (e) => {
        e.preventDefault(); setEnvoi(true);
        try { await interestAPI.subscribe({ email: nettoyerTexte(email), service }); toast.success('Merci, nous vous écrirons dès que les offres seront ouvertes.'); setEmail(''); }
        catch (err) { toast.error(err.message); } finally { setEnvoi(false); }
    };

    return (
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <header className="max-w-2xl">
                <h1 className="text-4xl font-extrabold sm:text-5xl">L’essentiel est gratuit</h1>
                <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">SEN TALENTA suit un modèle freemium : tout ce qui permet de structurer et présenter un projet est accessible à tous. Des services optionnels aideront les projets à gagner en visibilité.</p>
            </header>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border-2 border-blue-700 p-7 dark:border-blue-400" aria-labelledby="gratuit">
                    <h2 id="gratuit" className="text-2xl font-extrabold">Accès de base</h2>
                    <p className="mt-1 font-semibold text-blue-700 dark:text-blue-300">Gratuit</p>
                    <ul className="mt-5 space-y-3">{GRATUIT.map((g) => <li key={g} className="flex gap-3"><HiOutlineCheck className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />{g}</li>)}</ul>
                    <Button to="/auth/register" className="mt-7 w-full">Créer un compte</Button>
                </section>
                <section className="rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900" aria-labelledby="valeur">
                    <h2 id="valeur" className="text-2xl font-extrabold">Services à valeur ajoutée</h2>
                    <p className="mt-1 font-semibold text-slate-600 dark:text-slate-300">Tarifs en cours de définition</p>
                    <ul className="mt-5 space-y-3">{VALEUR.map((g) => <li key={g} className="flex gap-3"><HiOutlineCheck className="mt-1 shrink-0 text-amber-600" aria-hidden="true" />{g}</li>)}</ul>
                    <form onSubmit={soumettre} className="mt-7 space-y-3">
                        <Field label="Service qui vous intéresse" as="select" value={service} onChange={(e) => setService(e.target.value)}>
                            <option value="visibilite">Mise en avant de projet</option><option value="pack">Pack de visibilité</option><option value="coaching">Coaching renforcé</option>
                        </Field>
                        <Field label="Votre email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                        <Button type="submit" variante="soleil" className="w-full" chargement={envoi}>Être prévenu à l’ouverture</Button>
                    </form>
                </section>
            </div>
        </div>
    );
}
