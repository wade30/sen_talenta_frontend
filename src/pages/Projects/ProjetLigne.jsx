import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker } from 'react-icons/hi';

import Badge from '../../components/ui/Badge.jsx';
import Jauge from '../../components/ui/Jauge.jsx';

import { secteurLabel } from '@/config/brand.js';
import { etapeProjet, etapeInfo } from '@/lib/etape.js';
import { libelleDelai } from '@/lib/format.js';

export default function ProjetLigne({ projet }) {
  const etape = etapeInfo(etapeProjet(projet));

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-row dark:border-slate-800 dark:bg-slate-900">
      <Link
        to={`/projects/${projet.id}`}
        className="block aspect-[3/2] shrink-0 bg-slate-200 sm:aspect-auto sm:w-56"
        aria-label={`Voir le projet ${projet.titre}`}
      >
        <img
          src={projet.image}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge ton="atlantique">
            {secteurLabel(projet.secteur)}
          </Badge>

          <Badge ton={etape.ton}>
            {etape.label}
          </Badge>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          <Link
            to={`/projects/${projet.id}`}
            className="hover:text-blue-700 dark:hover:text-blue-300"
          >
            {projet.titre}
          </Link>
        </h3>

        <p className="line-clamp-2 text-slate-600 dark:text-slate-300">
          {projet.resume}
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          <HiOutlineLocationMarker
            className="mr-1 inline"
            aria-hidden="true"
          />
          {projet.ville}
          {' · '}
          {libelleDelai(projet.fin)}
          {' · '}
          {projet.contributeurs} contributeurs
        </p>

        <div className="mt-auto pt-1">
          <Jauge
            collecte={projet.collecte ?? projet.montant_collecte ?? 0}
            objectif={projet.objectif}
          />
        </div>
      </div>
    </article>
  );
}
