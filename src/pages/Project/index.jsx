// src/pages/projects/ProjectDetail.jsx

import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
    HiOutlineCheckCircle,
    HiOutlineLockClosed,
    HiOutlineLocationMarker,
    HiOutlineClock,
    HiOutlineUserGroup,
    HiOutlineShare,
    HiOutlineArrowLeft,
} from 'react-icons/hi';
import toast from 'react-hot-toast';

import Button from '../../components/ui/Button.jsx';
import Jauge from '../../components/ui/Jauge.jsx';
import Badge from '../../components/ui/Badge.jsx';
import BandeauPilote from '../../components/ui/BandeauPilote.jsx';

import { secteurLabel } from '@/config/brand.js';
import { fcfa, libelleDelai, dateLongue } from '@/lib/format.js';
import { getApiError } from '@/services/api/api.js';
import { getPublicProject } from '@/services/publicProjects.js';

const ETATS = {
    libere: ['succes', 'Fonds libérés'],
    en_attente: ['neutre', 'À venir'],
    en_revue: ['soleil', 'En vérification'],
};

export default function ProjectDetail() {
    const { id } = useParams();
    const [partageEnCours, setPartageEnCours] = useState(false);
    const projetQuery = useQuery({
        queryKey: ['projet-public', id],
        queryFn: () => getPublicProject(id),
        enabled: Boolean(id),
    });
    const p = projetQuery.data;
    const identifiantProjet = p?.id || id;

    const partager = async () => {
        if (!p || partageEnCours) return;

        setPartageEnCours(true);

        const donneesPartage = {
            title: p.titre || 'Projet SEN TALENTA',
            text: p.resume || p.description || '',
            url: window.location.href,
        };

        try {
            if (typeof navigator.share === 'function') {
                await navigator.share(donneesPartage);
            } else if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(donneesPartage.url);
                toast.success('Lien du projet copié.');
            } else {
                toast.error(
                    'Le partage n’est pas disponible sur ce navigateur.',
                );
            }
        } catch (error) {
            if (error?.name !== 'AbortError') {
                // Repli possible si le partage natif échoue.
                try {
                    await navigator.clipboard.writeText(
                        donneesPartage.url,
                    );
                    toast.success('Lien du projet copié.');
                } catch {
                    toast.error('Impossible de partager ce projet.');
                }
            }
        } finally {
            setPartageEnCours(false);
        }
    };

    if (projetQuery.isLoading) {
        return (
            <main className="mx-auto max-w-xl px-4 py-24 text-center" role="status">
                Chargement du projet…
            </main>
        );
    }

    if (!p) {
        return (
            <main className="mx-auto max-w-xl px-4 py-24 text-center">
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    Projet indisponible
                </h1>

                <p className="mt-3 text-slate-600 dark:text-slate-300">
                    {projetQuery.isError
                        ? getApiError(projetQuery.error)
                        : 'Ce projet n’existe pas ou n’est pas encore publié.'}
                </p>

                <Button to="/projects" className="mt-6">
                    Voir tous les projets
                </Button>
            </main>
        );
    }

    const objectif = Math.max(0, Number(p.objectif) || 0);
    const collecte = Math.max(
        0,
        Number(p.collecte ?? p.montant_collecte) || 0,
    );
    const contributeurs = Math.max(0, Number(p.contributeurs) || 0);

    const progression =
        objectif > 0
            ? Math.min(100, Math.round((collecte / objectif) * 100))
            : 0;

    const jalons = Array.isArray(p.jalons) ? p.jalons : [];
    const contreparties = Array.isArray(p.contreparties)
        ? p.contreparties
        : [];

    const lieu = [p.ville, p.region].filter(Boolean).join(', ');
    const description = p.description || p.resume;
    const secteur = secteurLabel(p.secteur || p.categorie);

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Fil d’Ariane */}
            <nav
                aria-label="Fil d’Ariane"
                className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
            >
                <Link to="/" className="hover:text-blue-700">
                    Accueil
                </Link>

                <span aria-hidden="true">/</span>

                <Link to="/projects" className="hover:text-blue-700">
                    Projets
                </Link>

                <span aria-hidden="true">/</span>

                <span
                    className="font-medium text-slate-700 dark:text-slate-200"
                    aria-current="page"
                >
                    {p.titre}
                </span>
            </nav>

            <Link
                to="/projects"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-300"
            >
                <HiOutlineArrowLeft aria-hidden="true" />
                Retour aux projets
            </Link>

            <div className="mt-6 grid items-start gap-10 lg:grid-cols-12">
                {/* Contenu principal */}
                <div className="min-w-0 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                        {secteur && (
                            <Badge ton="soleil">{secteur}</Badge>
                        )}

                        {p.statut && (
                            <Badge ton="neutre">{p.statut}</Badge>
                        )}

                        {p.phase && (
                            <Badge ton="neutre">{p.phase}</Badge>
                        )}
                    </div>

                    <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl dark:text-white">
                        {p.titre}
                    </h1>

                    {p.resume && (
                        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                            {p.resume}
                        </p>
                    )}

                    {/* Image principale */}
                    {p.image ? (
                        <img
                            src={p.image}
                            alt={`Illustration du projet ${p.titre}`}
                            className="mt-6 aspect-[16/10] w-full rounded-2xl bg-slate-100 object-cover dark:bg-slate-800"
                            onError={(event) => {
                                event.currentTarget.style.display = 'none';
                            }}
                        />
                    ) : (
                        <div className="mt-6 flex aspect-[16/10] items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            Image du projet non disponible
                        </div>
                    )}

                    {/* Informations sur le projet */}
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
                        {lieu && (
                            <span className="inline-flex items-center gap-2">
                                <HiOutlineLocationMarker
                                    size={18}
                                    aria-hidden="true"
                                />
                                {lieu}
                            </span>
                        )}

                        <span className="inline-flex items-center gap-2">
                            <HiOutlineUserGroup
                                size={18}
                                aria-hidden="true"
                            />
                            {p.porteur?.nom
                                ? `Porté par ${p.porteur.nom}`
                                : 'Porteur non précisé'}
                        </span>
                    </div>

                    {/* Présentation détaillée */}
                    <section className="mt-10" aria-labelledby="a-propos">
                        <h2
                            id="a-propos"
                            className="text-2xl font-bold text-slate-900 dark:text-white"
                        >
                            À propos du projet
                        </h2>

                        {description ? (
                            <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-700 dark:text-slate-200">
                                {description}
                            </p>
                        ) : (
                            <p className="mt-4 text-slate-500 dark:text-slate-400">
                                La description détaillée de ce projet sera
                                ajoutée prochainement.
                            </p>
                        )}
                    </section>

                    {/* Détails complémentaires */}
                    <section
                        className="mt-10"
                        aria-labelledby="details-projet"
                    >
                        <h2
                            id="details-projet"
                            className="text-2xl font-bold text-slate-900 dark:text-white"
                        >
                            Informations du projet
                        </h2>

                        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                <dt className="text-sm text-slate-500 dark:text-slate-400">
                                    Secteur
                                </dt>
                                <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                                    {secteur || 'Non précisé'}
                                </dd>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                <dt className="text-sm text-slate-500 dark:text-slate-400">
                                    Localisation
                                </dt>
                                <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                                    {lieu || 'Non précisée'}
                                </dd>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                <dt className="text-sm text-slate-500 dark:text-slate-400">
                                    Objectif financier
                                </dt>
                                <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                                    {objectif > 0
                                        ? fcfa(objectif)
                                        : 'Non renseigné'}
                                </dd>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                <dt className="text-sm text-slate-500 dark:text-slate-400">
                                    Porteur du projet
                                </dt>
                                <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                                    {p.porteur?.nom || 'Non précisé'}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    {/* Utilisation des fonds */}
                    <section className="mt-10" aria-labelledby="jalons">
                        <h2
                            id="jalons"
                            className="text-2xl font-bold text-slate-900 dark:text-white"
                        >
                            Comment les fonds seront utilisés
                        </h2>

                        <p className="mt-2 text-slate-600 dark:text-slate-300">
                            Consultez les étapes prévues pour la réalisation
                            du projet et le suivi de l’utilisation des fonds.
                        </p>

                        {jalons.length > 0 ? (
                            <ol className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                                {jalons.map((j, index) => {
                                    const [ton, libelle] =
                                        ETATS[j.etat] || ETATS.en_attente;

                                    return (
                                        <li
                                            key={j.id ?? `${j.titre}-${index}`}
                                            className="flex flex-wrap items-center justify-between gap-3 p-4"
                                        >
                                            <div className="flex items-center gap-3">
                                                {j.etat === 'libere' ? (
                                                    <HiOutlineCheckCircle
                                                        size={22}
                                                        className="text-emerald-600"
                                                        aria-hidden="true"
                                                    />
                                                ) : (
                                                    <HiOutlineLockClosed
                                                        size={22}
                                                        className="text-slate-400"
                                                        aria-hidden="true"
                                                    />
                                                )}

                                                <span className="font-semibold text-slate-900 dark:text-white">
                                                    {j.titre ||
                                                        `Étape ${index + 1}`}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className="font-bold text-slate-900 dark:text-white">
                                                    {fcfa(
                                                        Number(j.montant) || 0,
                                                    )}
                                                </span>

                                                <Badge ton={ton}>
                                                    {libelle}
                                                </Badge>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        ) : (
                            <p className="mt-4 rounded-xl bg-slate-50 p-4 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                                Les étapes de financement seront précisées
                                prochainement.
                            </p>
                        )}
                    </section>

                    {/* Contreparties */}
                    <section
                        className="mt-10"
                        aria-labelledby="contreparties"
                    >
                        <h2
                            id="contreparties"
                            className="text-2xl font-bold text-slate-900 dark:text-white"
                        >
                            Contreparties
                        </h2>

                        {contreparties.length > 0 ? (
                            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                                {contreparties.map((c, index) => (
                                    <li
                                        key={c.id ?? c.seuil ?? index}
                                        className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
                                    >
                                        <p className="text-lg font-bold text-blue-700 dark:text-blue-300">
                                            Dès {fcfa(
                                                Number(c.seuil) || 0,
                                            )}
                                        </p>

                                        <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                                            {c.titre ||
                                                'Contribution au projet'}
                                        </p>

                                        {c.description && (
                                            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                                {c.description}
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-4 rounded-xl bg-slate-50 p-4 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                                Aucune contrepartie n’est renseignée pour
                                ce projet.
                            </p>
                        )}
                    </section>
                </div>

                {/* Colonne de financement */}
                <aside className="min-w-0 lg:col-span-5">
                    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-lift sm:p-6 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Soutenir ce projet
                        </h2>

                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Montant collecté
                            </p>

                            <p className="mt-1 text-3xl font-extrabold text-blue-700 dark:text-blue-300">
                                {fcfa(collecte)}
                            </p>

                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                sur {objectif > 0
                                    ? fcfa(objectif)
                                    : 'un objectif non renseigné'}
                            </p>
                        </div>

                        <Jauge
                            collecte={collecte}
                            objectif={objectif}
                        />

                        <div
                            className="flex items-center justify-between text-sm"
                            aria-label={`Progression du financement : ${progression}%`}
                        >
                            <span className="text-slate-600 dark:text-slate-300">
                                Progression
                            </span>
                            <strong className="text-slate-900 dark:text-white">
                                {progression} %
                            </strong>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Contributeurs
                                </p>
                                <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                                    {contributeurs}
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Fin de campagne
                                </p>
                                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                                    {p.fin
                                        ? dateLongue(p.fin)
                                        : 'Non précisée'}
                                </p>
                            </div>
                        </div>

                        <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <HiOutlineClock
                                size={18}
                                aria-hidden="true"
                            />
                            {p.fin
                                ? libelleDelai(p.fin)
                                : 'Durée non précisée'}
                        </p>

                        {p.campaignId ? (
<Button
    to={`/projects/${identifiantProjet}/contribute`}
    variante="soleil"
    taille="lg"
    className="w-full"
>
    Soutenir ce projet
</Button>
                        ) : (
<p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
    Aucune campagne active n’est associée à ce projet pour le moment.
</p>
                        )}

<button
    type="button"
    onClick={partager}
    disabled={partageEnCours}
    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
>
    <HiOutlineShare
        size={18}
        aria-hidden="true"
    />
    {partageEnCours
        ? 'Partage en cours…'
        : 'Partager le projet'}
</button>

<BandeauPilote />

{p.fin && (
    <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
        La date de fin indiquée est le{' '}
        {dateLongue(p.fin)}.
    </p>
)}
</div>
</aside>
</div>
</main>
);
}
