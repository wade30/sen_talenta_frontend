import { Link } from 'react-router-dom';

import { secteurLabel } from '@/config/brand.js';
import { fcfa, libelleDelai, nombre } from '@/lib/format.js';

/** Carte du catalogue public, du visuel aux informations de financement. */
export default function ProjetCard({ projet }) {
    if (!projet?.id) return null;

    const titre = projet.titre || 'Projet sans titre';
    const detail = `/projects/${projet.id}`;
    const objectif = Math.max(0, Number(projet.objectif) || 0);
    const collecte = Math.max(0, Number(projet.collecte) || 0);
    const contributeurs = Math.max(0, Number(projet.contributeurs) || 0);
    const progression = Math.max(0, Math.min(100, Number(projet.progression) || 0));
    const atteint = objectif > 0 && collecte >= objectif;

    return (
        <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--st-line)] bg-[var(--st-card)]">
            <Link
                to={detail}
                aria-label={`Voir le projet ${titre}`}
                className="relative isolate flex aspect-[8/5] items-center justify-center bg-[var(--st-clay)] text-sm text-[var(--st-muted)] focus-visible:outline-offset-[-4px]"
            >
                <span aria-hidden="true">Photo indisponible</span>
                {projet.image && (
                    <img
                        src={projet.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                )}
            </Link>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="flex flex-wrap gap-x-2 text-sm text-[var(--st-muted)]">
                    <span className="font-semibold">{secteurLabel(projet.secteur)}</span>
                    {projet.ville && <span>{projet.ville}</span>}
                </p>
                <h3 className="mt-1 break-words font-display text-xl font-semibold leading-snug tracking-[-0.02em]">
                    <Link to={detail} className="underline-offset-4 hover:underline">{titre}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 break-words text-[0.9375rem] leading-snug text-[var(--st-muted)]">
                    {projet.resume || projet.description || 'Aucune description disponible.'}
                </p>
                {projet.porteur?.nom && (
                    <p className="mt-2 break-words text-sm text-[var(--st-muted)]">Par {projet.porteur.nom}</p>
                )}

                <div className="mt-auto space-y-2 pt-4">
                    <dl className="flex flex-wrap justify-between gap-x-3 text-sm tabular-nums">
                        <div>
                            <dt className="text-[var(--st-muted)]">Collectés</dt>
                            <dd className="font-semibold">{fcfa(collecte)}</dd>
                        </div>
                        <div>
                            <dt className="text-[var(--st-muted)]">Objectif</dt>
                            <dd className="font-semibold">{fcfa(objectif)}</dd>
                        </div>
                    </dl>
                    <div className="st-meter" aria-hidden="true">
                        <span style={{ width: `${progression}%` }} />
                    </div>
                    <p className="flex flex-wrap justify-between gap-x-3 text-sm text-[var(--st-muted)]">
                        <span>{atteint ? 'Objectif atteint' : `${progression} % financé`}</span>
                        <span>{nombre(contributeurs)} {contributeurs > 1 ? 'contributeurs' : 'contributeur'}</span>
                    </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--st-line)] pt-2">
                    <Link to={detail} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
                        Voir le détail
                    </Link>
                    {projet.campaignId ? (
                        <Link to={`${detail}/contribute`} className="st-btn st-btn--terra st-btn--sm">Contribuer</Link>
                    ) : (
                        <span className="text-sm text-[var(--st-muted)]">Campagne à venir</span>
                    )}
                </div>
                {projet.fin && <p className="text-sm text-[var(--st-muted)]">{libelleDelai(projet.fin)}</p>}
            </div>
        </article>
    );
}
