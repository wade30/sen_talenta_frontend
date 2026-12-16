// src/pages/projects/ProjectDetail.jsx

import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, useReducedMotion } from 'framer-motion';
import {
    HiOutlineCheckCircle,
    HiOutlineLockClosed,
    HiOutlineLocationMarker,
    HiOutlineClock,
    HiOutlineUserGroup,
    HiOutlineShare,
    HiOutlineArrowLeft,
    HiOutlineArrowRight,
} from 'react-icons/hi';
import toast from 'react-hot-toast';

import BandeauPilote from '../../components/ui/BandeauPilote.jsx';
import { revealGroup, rise, riseSoft, zoomIn } from '../../components/v3/motion.js';

import { secteurLabel } from '@/config/brand.js';
import { fcfa, libelleDelai, dateLongue } from '@/lib/format.js';
import { getApiError } from '@/services/api/api.js';
import { getPublicProject } from '@/services/publicProjects.js';

const ETATS = {
    libere: { libelle: 'Fonds libérés', classe: 'bg-[var(--st-clay)] text-[var(--st-forest)]' },
    en_attente: { libelle: 'À venir', classe: 'bg-[var(--st-clay)] text-[var(--st-muted)]' },
    en_revue: { libelle: 'En vérification', classe: 'bg-[var(--st-sun)] text-[#14231c]' },
};

/** Titre de section numéroté : 01, 02… */
function TitreBloc({ numero, id, children }) {
    return (
        <div className="border-t border-[var(--st-line)] pt-7">
            <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                {numero}
            </p>
            <h2
                id={id}
                className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
            >
                {children}
            </h2>
        </div>
    );
}

export default function ProjectDetail() {
    const { id } = useParams();
    const [partageEnCours, setPartageEnCours] = useState(false);
    const reduce = useReducedMotion();
    const projetQuery = useQuery({
        queryKey: ['projet-public', id],
        queryFn: () => getPublicProject(id),
        enabled: Boolean(id),
        retry: 1,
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
            <div className="st-page min-h-dvh pb-24">
                <div className="st-shell pt-10" role="status" aria-live="polite">
                    <span className="sr-only">Chargement du projet…</span>
                    <div className="h-3 w-40 animate-pulse rounded-full bg-[var(--st-clay)]" />
                    <div className="mt-8 h-12 w-full max-w-2xl animate-pulse rounded-2xl bg-[var(--st-clay)]" />
                    <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded-full bg-[var(--st-clay)]" />
                    <div className="mt-10 aspect-[16/9] w-full animate-pulse rounded-[2rem] bg-[var(--st-clay)]" />
                </div>
            </div>
        );
    }

    if (!p) {
        return (
            <div className="st-page min-h-dvh pb-24">
                <div className="st-shell pt-16 sm:pt-24">
                    <div className="max-w-xl">
                        <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                            <span
                                aria-hidden="true"
                                className="size-1.5 rotate-45 bg-[var(--st-terra)]"
                            />
                            Projet introuvable
                        </p>

                        <h1 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.4rem)] font-semibold leading-[0.97] tracking-[-0.035em] text-[var(--st-ink)]">
                            Impossible d’afficher ce{' '}
                            <span className="italic text-[var(--st-terra)]">projet</span>.
                        </h1>

                        <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-[var(--st-muted)]">
                            {projetQuery.isError
                                ? getApiError(projetQuery.error)
                                : 'Ce projet n’existe pas ou n’est pas encore publié.'}
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link to="/projects" className="st-btn st-btn--forest">
                                Voir tous les projets
                                <HiOutlineArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link to="/" className="st-btn st-btn--outline">
                                Retour à l’accueil
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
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

    const groupe = reduce ? {} : revealGroup(0, 0.07);

    return (
        <div className="st-page pb-24">
            <div className="st-shell">
                {/* Fil d’Ariane */}
                <nav
                    aria-label="Fil d’Ariane"
                    className="flex flex-wrap items-center gap-2 border-b border-[var(--st-line)] pb-4 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]"
                >
                    <Link to="/" className="transition-colors hover:text-[var(--st-terra)]">
                        Accueil
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <Link to="/projects" className="transition-colors hover:text-[var(--st-terra)]">
                        Projets
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <span aria-current="page" className="text-[var(--st-ink)]">
                        {p.titre}
                    </span>
                </nav>

                <motion.header
                    {...groupe}
                    className="grid gap-8 pt-10 pb-10 lg:grid-cols-12 lg:items-end lg:gap-12"
                >
                    <div className="min-w-0 lg:col-span-8">
                        <motion.div variants={riseSoft} className="flex flex-wrap items-center gap-2">
                            {secteur && (
                                <span className="rounded-full bg-[var(--st-clay)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-forest)]">
                                    {secteur}
                                </span>
                            )}

                            {p.statut && (
                                <span className="rounded-full border border-[var(--st-line)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                    {p.statut}
                                </span>
                            )}

                            {p.phase && (
                                <span className="rounded-full border border-[var(--st-line)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                    {p.phase}
                                </span>
                            )}
                        </motion.div>

                        <motion.h1
                            variants={rise}
                            className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--st-ink)]"
                        >
                            {p.titre}
                        </motion.h1>

                        {p.resume && (
                            <motion.p
                                variants={riseSoft}
                                className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--st-muted)] sm:text-base"
                            >
                                {p.resume}
                            </motion.p>
                        )}

                        <motion.div
                            variants={riseSoft}
                            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] text-[var(--st-muted)]"
                        >
                            {lieu && (
                                <span className="inline-flex items-center gap-2">
                                    <HiOutlineLocationMarker size={16} aria-hidden="true" />
                                    {lieu}
                                </span>
                            )}

                            <span className="inline-flex items-center gap-2">
                                <HiOutlineUserGroup size={16} aria-hidden="true" />
                                {p.porteur?.nom
                                    ? `Porté par ${p.porteur.nom}`
                                    : 'Porteur non précisé'}
                            </span>

                            {p.fin && (
                                <span className="inline-flex items-center gap-2">
                                    <HiOutlineClock size={16} aria-hidden="true" />
                                    {libelleDelai(p.fin)}
                                </span>
                            )}
                        </motion.div>
                    </div>

                    <motion.div variants={riseSoft} className="lg:col-span-4">
                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                        >
                            <HiOutlineArrowLeft size={14} aria-hidden="true" />
                            Retour aux projets
                        </Link>
                    </motion.div>
                </motion.header>

                {/* Image principale */}
                <motion.div
                    {...(reduce ? {} : zoomIn)}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] bg-[var(--st-clay)] ring-1 ring-black/5 sm:aspect-[16/9] dark:ring-white/10"
                >
                    {p.image ? (
                        <img
                            src={p.image}
                            alt={`Illustration du projet ${p.titre}`}
                            className="size-full object-cover"
                            onError={(event) => {
                                event.currentTarget.style.display = 'none';
                            }}
                        />
                    ) : (
                        <div className="grid size-full place-items-center px-6 text-center">
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                                Image du projet non disponible
                            </p>
                        </div>
                    )}
                </motion.div>

                <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
                    {/* Contenu principal */}
                    <div className="min-w-0 space-y-12 lg:col-span-7">
                        <section aria-labelledby="a-propos">
                            <TitreBloc numero="01 — Le projet" id="a-propos">
                                À propos du projet
                            </TitreBloc>

                            {description ? (
                                <p className="mt-5 whitespace-pre-line text-[15px] leading-8 text-[var(--st-muted)]">
                                    {description}
                                </p>
                            ) : (
                                <p className="mt-5 text-[15px] leading-8 text-[var(--st-muted)]">
                                    La description détaillée de ce projet sera
                                    ajoutée prochainement.
                                </p>
                            )}
                        </section>

                        <section aria-labelledby="details-projet">
                            <TitreBloc numero="02 — Repères" id="details-projet">
                                Informations du projet
                            </TitreBloc>

                            <dl className="mt-6 grid gap-px overflow-hidden rounded-[1.5rem] bg-[var(--st-line)] ring-1 ring-[var(--st-line)] sm:grid-cols-2">
                                {[
                                    ['Secteur', secteur || 'Non précisé'],
                                    ['Localisation', lieu || 'Non précisée'],
                                    [
                                        'Objectif financier',
                                        objectif > 0 ? fcfa(objectif) : 'Non renseigné',
                                    ],
                                    ['Porteur du projet', p.porteur?.nom || 'Non précisé'],
                                ].map(([label, valeur]) => (
                                    <div key={label} className="bg-[var(--st-card)] p-5">
                                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                                            {label}
                                        </dt>
                                        <dd className="mt-2 font-display text-[1.1rem] font-semibold leading-tight text-[var(--st-ink)]">
                                            {valeur}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        <section aria-labelledby="jalons">
                            <TitreBloc numero="03 — Transparence" id="jalons">
                                Comment les fonds seront utilisés
                            </TitreBloc>

                            <p className="mt-4 text-[14px] leading-relaxed text-[var(--st-muted)]">
                                Les étapes prévues pour la réalisation du projet
                                et le suivi de l’utilisation des fonds.
                            </p>

                            {jalons.length > 0 ? (
                                <ol className="mt-6 overflow-hidden rounded-[1.5rem] ring-1 ring-[var(--st-line)]">
                                    {jalons.map((j, index) => {
                                        const etat =
                                            ETATS[j.etat] || ETATS.en_attente;

                                        return (
                                            <li
                                                key={j.id ?? `${j.titre}-${index}`}
                                                className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--st-line)] bg-[var(--st-card)] px-5 py-4 last:border-b-0"
                                            >
                                                <div className="flex min-w-0 items-center gap-3">
                                                    {j.etat === 'libere' ? (
                                                        <HiOutlineCheckCircle
                                                            size={20}
                                                            className="shrink-0 text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                                                            aria-hidden="true"
                                                        />
                                                    ) : (
                                                        <HiOutlineLockClosed
                                                            size={20}
                                                            className="shrink-0 text-[var(--st-muted)]"
                                                            aria-hidden="true"
                                                        />
                                                    )}

                                                    <span className="min-w-0 font-display text-[1.05rem] font-semibold leading-tight text-[var(--st-ink)]">
                                                        {j.titre ||
                                                            `Étape ${index + 1}`}
                                                    </span>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-3">
                                                    <span className="chiffre text-[1.05rem] font-semibold text-[var(--st-ink)]">
                                                        {fcfa(Number(j.montant) || 0)}
                                                    </span>

                                                    <span
                                                        className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${etat.classe}`}
                                                    >
                                                        {etat.libelle}
                                                    </span>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ol>
                            ) : (
                                <p className="mt-6 rounded-[1.25rem] bg-[var(--st-clay)] p-5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    Les étapes de financement seront précisées
                                    prochainement.
                                </p>
                            )}
                        </section>

                        <section aria-labelledby="contreparties">
                            <TitreBloc numero="04 — Rejoindre" id="contreparties">
                                Contreparties
                            </TitreBloc>

                            {contreparties.length > 0 ? (
                                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                                    {contreparties.map((c, index) => (
                                        <li
                                            key={c.id ?? c.seuil ?? index}
                                            className="st-lift rounded-[1.4rem] bg-[var(--st-card)] p-5 ring-1 ring-[var(--st-line)]"
                                        >
                                            <p className="chiffre text-[1.6rem] font-semibold leading-none text-[var(--st-terra)]">
                                                Dès {fcfa(Number(c.seuil) || 0)}
                                            </p>

                                            <p className="mt-3 font-display text-[1.05rem] font-semibold leading-snug text-[var(--st-ink)]">
                                                {c.titre ||
                                                    'Contribution au projet'}
                                            </p>

                                            {c.description && (
                                                <p className="mt-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                                    {c.description}
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-6 rounded-[1.25rem] bg-[var(--st-clay)] p-5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    Aucune contrepartie n’est renseignée pour
                                    ce projet.
                                </p>
                            )}
                        </section>
                    </div>

                    {/* Colonne de financement */}
                    <aside className="min-w-0 lg:col-span-5">
                        <div className="space-y-5 lg:sticky lg:top-24">
                            <div className="rounded-[1.75rem] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] sm:p-7">
                                <p className="st-kicker text-[var(--st-sun)]">
                                    Soutenir ce projet
                                </p>

                                <p className="chiffre mt-4 text-[clamp(2.3rem,4vw,3rem)] font-semibold leading-none text-[var(--st-on-forest)]">
                                    {fcfa(collecte)}
                                </p>

                                <p className="mt-2 text-[12px] text-[#fbf6e9]/60">
                                    sur {objectif > 0
                                        ? fcfa(objectif)
                                        : 'un objectif non renseigné'}
                                </p>

                                <div className="mt-5 st-meter" data-ton="sun">
                                    <span style={{ width: `${Math.max(progression, 2)}%` }} />
                                </div>

                                <div className="mt-2.5 flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#fbf6e9]/60">
                                    <span>Progression</span>
                                    <span className="chiffre text-[13px] font-bold text-[var(--st-sun)]">
                                        {progression} %
                                    </span>
                                </div>

                                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[1.1rem] bg-white/10">
                                    <div className="bg-[var(--st-forest)] p-4">
                                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#fbf6e9]/50">
                                            Contributeurs
                                        </dt>
                                        <dd className="chiffre mt-1.5 text-[1.35rem] font-semibold leading-none text-[var(--st-on-forest)]">
                                            {contributeurs}
                                        </dd>
                                    </div>

                                    <div className="bg-[var(--st-forest)] p-4">
                                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#fbf6e9]/50">
                                            Fin de campagne
                                        </dt>
                                        <dd className="mt-1.5 text-[12px] font-semibold leading-snug text-[var(--st-on-forest)]">
                                            {p.fin ? dateLongue(p.fin) : 'Non précisée'}
                                        </dd>
                                    </div>
                                </dl>

                                {p.fin && (
                                    <p className="mt-4 inline-flex items-center gap-2 text-[12px] text-[#fbf6e9]/70">
                                        <HiOutlineClock size={15} aria-hidden="true" />
                                        {libelleDelai(p.fin)}
                                    </p>
                                )}

                                <div className="mt-6 space-y-2.5">
                                    {p.campaignId ? (
                                        <Link
                                            to={`/projects/${identifiantProjet}/contribute`}
                                            className="st-btn st-btn--sun w-full"
                                        >
                                            Soutenir ce projet
                                            <HiOutlineArrowRight size={16} aria-hidden="true" />
                                        </Link>
                                    ) : (
                                        <p className="rounded-[1rem] bg-white/5 p-4 text-[12px] leading-relaxed text-[#fbf6e9]/70">
                                            Aucune campagne active n’est associée
                                            à ce projet pour le moment.
                                        </p>
                                    )}

                                    <button
                                        type="button"
                                        onClick={partager}
                                        disabled={partageEnCours}
                                        className="st-btn st-btn--onforest w-full"
                                    >
                                        <HiOutlineShare size={16} aria-hidden="true" />
                                        {partageEnCours
                                            ? 'Partage en cours…'
                                            : 'Partager le projet'}
                                    </button>
                                </div>
                            </div>

                            <BandeauPilote />

                            {p.fin && (
                                <p className="px-1 text-[12px] leading-relaxed text-[var(--st-muted)]">
                                    La date de fin indiquée est le{' '}
                                    {dateLongue(p.fin)}.
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
