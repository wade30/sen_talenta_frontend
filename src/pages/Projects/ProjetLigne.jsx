import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi';

import Jauge from '../../components/ui/Jauge.jsx';

import { secteurLabel } from '@/config/brand.js';
import { etapeProjet, etapeInfo } from '@/lib/etape.js';
import { libelleDelai } from '@/lib/format.js';

/** Vue liste V3 : la photo en bandeau, les chiffres à droite. */
export default function ProjetLigne({ projet }) {
  const etape = etapeInfo(etapeProjet(projet));

  return (
    <article className="st-card flex flex-col overflow-hidden rounded-xl border border-[var(--st-line)] sm:flex-row">
      <Link
        to={`/projects/${projet.id}`}
        className="relative isolate grid aspect-[3/2] shrink-0 place-items-center overflow-hidden bg-[var(--st-clay)] text-sm text-[var(--st-muted)] focus-visible:outline-offset-[-4px] sm:aspect-auto sm:w-44 lg:w-56"
        aria-label={`Voir le projet ${projet.titre}`}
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

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-[var(--st-ink)]">
            {secteurLabel(projet.secteur)}
          </span>
          <span className="text-[var(--st-muted)]">{etape.label}</span>
        </div>

        <h3 className="mt-2 break-words font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
          <Link to={`/projects/${projet.id}`} className="st-underline">
            {projet.titre}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 break-words text-[0.9375rem] leading-snug text-[var(--st-muted)]">
          {projet.resume}
        </p>

        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--st-muted)]">
          <HiOutlineLocationMarker className="inline shrink-0" size={13} aria-hidden="true" />
          {projet.ville}
          <span aria-hidden="true" className="opacity-40">·</span>
          {libelleDelai(projet.fin)}
          <span aria-hidden="true" className="opacity-40">·</span>
          {projet.contributeurs} contributeurs
        </p>

        <div className="mt-auto pt-4">
          <Jauge
            collecte={projet.collecte ?? projet.montant_collecte ?? 0}
            objectif={projet.objectif}
          />
        </div>
      </div>

      <div className="hidden shrink-0 items-center pr-5 sm:flex">
        <Link
          to={`/projects/${projet.id}`}
          aria-label={`Ouvrir ${projet.titre}`}
          className="grid size-10 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
        >
          <HiOutlineArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
