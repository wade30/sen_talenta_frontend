import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
    HiOutlineSearch,
    HiOutlineViewGrid,
    HiOutlineViewList,
    HiOutlineAdjustments,
    HiOutlineArrowRight,
} from 'react-icons/hi';
import ProjetCard from '../../components/layouts/ProjetCard.jsx';
import BandeauPilote from '../../components/ui/BandeauPilote.jsx';
import PageHeader from '../../components/v3/PageHeader.jsx';
import { SECTEURS } from '@/config/brand.js';
import { etapeProjet, ETAPES, REGIONS } from '@/lib/etape.js';
import { getApiError } from '@/services/api/api.js';
import { getPublicProjects } from '@/services/publicProjects.js';
import { paginer } from '@/hooks/useFiltresUrl.js';
import ProjetLigne from "@/pages/Projects/ProjetLigne.jsx";
import Choix from "@/pages/Projects/Choix.jsx";

const TRIS = [
    ['populaire', 'Les plus soutenus'],
    ['avancement', 'Les plus avancés'],
    ['fin', 'Bientôt terminés'],
    ['recent', 'Les plus récents'],
];
const CHAMP = 'st-field';
const TAILLE = 6;

const LEGENDE =
    'mb-2.5 text-sm font-semibold text-[var(--st-muted)]';

/** Filtres, tri, vue et page vivent dans l'URL : la recherche se partage et le bouton retour fonctionne. */
export default function Projects() {
    const [params, setParams] = useSearchParams();
    const [filtresOuverts, setFiltresOuverts] = useState(false);
    const projetsQuery = useQuery({
        queryKey: ['projets-publics'],
        queryFn: getPublicProjects,
        retry: 1,
    });
    const projets = projetsQuery.data ?? [];
    const isLoading = projetsQuery.isLoading;
    const isFetching = projetsQuery.isFetching;
    const isError = projetsQuery.isError;
    const refetch = projetsQuery.refetch;
    const f = {
        q: params.get('q') ?? '', secteur: params.get('secteur') ?? 'all', etape: params.get('etape') ?? 'all',
        region: params.get('region') ?? 'all', tri: params.get('tri') ?? 'populaire', page: Number(params.get('page') ?? 1),
    };
    const vue = params.get('vue') === 'liste' ? 'liste' : 'grille';

    const resultatsFiltres = projets.filter((projet) => {
        const recherche = f.q.trim().toLowerCase();

        const correspondRecherche =
            !recherche ||
            [
                projet.titre,
                projet.resume,
                projet.description,
                projet.ville,
                projet.region,
                projet.secteur,
                projet.porteur?.nom,
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase()
                .includes(recherche);

        const correspondSecteur =
            f.secteur === 'all' ||
            projet.secteur === f.secteur ||
            projet.categorie === f.secteur;

        const correspondEtape =
            f.etape === 'all' || etapeProjet(projet) === f.etape;

        const correspondRegion =
            f.region === 'all' || projet.region === f.region;

        return (
            correspondRecherche &&
            correspondSecteur &&
            correspondEtape &&
            correspondRegion
        );
    });

    switch (f.tri) {
        case 'populaire':
            resultatsFiltres.sort(
                (a, b) => b.contributeurs - a.contributeurs,
            );
            break;

        case 'avancement':
            resultatsFiltres.sort(
                (a, b) => b.progression - a.progression,
            );
            break;

        case 'fin':
            resultatsFiltres.sort((a, b) => {
                if (!a.fin) return 1;
                if (!b.fin) return -1;
                return new Date(a.fin) - new Date(b.fin);
            });
            break;

        default:
            break;
    }

    const data = paginer(resultatsFiltres, f.page, TAILLE);
    const actifs = ['secteur', 'etape', 'region'].filter((k) => f[k] !== 'all').length + (f.q ? 1 : 0);

    const maj = (patch) => {
        const suivant = new URLSearchParams(params);
        Object.entries({ page: 1, ...patch }).forEach(([k, v]) => (v === '' || v === 'all' || (k === 'page' && v === 1) || (k === 'vue' && v === 'grille') ? suivant.delete(k) : suivant.set(k, v)));
        if (suivant.toString() !== params.toString()) {
            setParams(suivant, { replace: 'q' in patch && params.has('q') });
        }
    };
    const reinitialiser = () => {
        const suivant = new URLSearchParams(vue === 'liste' ? { vue } : {});
        if (suivant.toString() !== params.toString()) setParams(suivant);
    };

    return (
        <div className="st-page pb-20">
            <PageHeader
                titre="Projets créatifs à soutenir"
                texte="Découvrez des projets de musique, de mode, de cinéma et d’arts visuels, au Sénégal et dans la diaspora."
                fil={[{ label: 'Projets' }]}
                image="/img/photos/banniere-projets.jpg"
                imageAlt="Un artisan du Village des Arts de Dakar au travail."
                actions={
                    <>
                        <Link to="/projets/deposer" className="st-btn st-btn--terra">
                            Déposer un projet
                            <HiOutlineArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link to="/ecosystem" className="st-btn st-btn--cream">
                            Comprendre le parcours
                        </Link>
                    </>
                }
            />

            <div className="st-shell pt-3">
                <BandeauPilote />

                <div className="mt-4 grid gap-6 lg:grid-cols-[16.5rem_1fr] lg:gap-10">
                    <aside aria-label="Filtres" className="lg:sticky lg:top-24 lg:self-start">
                        <button
                            type="button"
                            aria-expanded={filtresOuverts}
                            aria-controls="filtres-projets"
                            onClick={() => setFiltresOuverts((o) => !o)}
                            className="talenta-filter-toggle lg:hidden"
                        >
                            <span className="inline-flex items-center gap-2">
                                <HiOutlineAdjustments size={18} aria-hidden="true" />
                                Filtres
                                {actifs > 0 && (
                                    <span className="grid size-5 place-items-center rounded-full bg-[var(--st-terra)] text-[10px] text-white">
                                        {actifs}
                                    </span>
                                )}
                            </span>
                            <ChevronDown size={18} aria-hidden="true" className="talenta-disclosure__icon" />
                        </button>

                        <div id="filtres-projets" className={`${filtresOuverts ? 'mt-3 block' : 'hidden'} lg:mt-0 lg:block`}>
                            <div className="talenta-filter-panel">
                                <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
                                    <label htmlFor="recherche-projets" className="sr-only">
                                        Rechercher un projet, un artiste ou une ville
                                    </label>
                                    <HiOutlineSearch
                                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--st-muted)]"
                                        size={17}
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="recherche-projets"
                                        name="q"
                                        type="search"
                                        placeholder="Un projet, un artiste…"
                                        value={f.q}
                                        onChange={(e) => maj({ q: e.target.value })}
                                        className={`${CHAMP} st-field--search`}
                                    />
                                </form>

                                <fieldset className="mt-6">
                                    <legend className={LEGENDE}>Domaine créatif</legend>
                                    <div className="flex flex-col items-start gap-0.5">
                                        <Choix nom="secteur" valeur="all" courant={f.secteur} onChange={(v) => maj({ secteur: v })}>
                                            Tous les domaines
                                        </Choix>
                                        {SECTEURS.map((s) => (
                                            <Choix key={s.id} nom="secteur" valeur={s.id} courant={f.secteur} onChange={(v) => maj({ secteur: v })}>
                                                {s.label}
                                            </Choix>
                                        ))}
                                    </div>
                                </fieldset>

                                <fieldset className="mt-6">
                                    <legend className={LEGENDE}>Étape du projet</legend>
                                    <div className="flex flex-col items-start gap-0.5">
                                        <Choix nom="etape" valeur="all" courant={f.etape} onChange={(v) => maj({ etape: v })}>
                                            Toutes les étapes
                                        </Choix>
                                        {ETAPES.map((e) => (
                                            <Choix key={e.id} nom="etape" valeur={e.id} courant={f.etape} onChange={(v) => maj({ etape: v })}>
                                                {e.label}
                                            </Choix>
                                        ))}
                                    </div>
                                </fieldset>

                                <div className="mt-6">
                                    <label htmlFor="region" className={`block ${LEGENDE}`}>
                                        Région
                                    </label>
                                    <select id="region" value={f.region} onChange={(e) => maj({ region: e.target.value })} className={CHAMP}>
                                        <option value="all">Toutes les régions</option>
                                        {REGIONS.map((r) => (
                                            <option key={r} value={r}>{r}</option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    type="button"
                                    onClick={reinitialiser}
                                    disabled={actifs === 0 && f.tri === 'populaire'}
                                    className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full border border-[var(--st-line)] text-[12px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:opacity-40"
                                >
                                    Réinitialiser les filtres
                                </button>
                            </div>
                        </div>
                    </aside>

                    <section aria-label="Résultats">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--st-line)] pb-4">
                            <p className="text-[13px] text-[var(--st-muted)]" aria-live="polite">
                                {isLoading
                                    ? 'Chargement des projets…'
                                    : `${data.total} projet${data.total > 1 ? 's' : ''} trouvé${data.total > 1 ? 's' : ''}`}
                            </p>
                            <div className="flex flex-wrap items-center gap-2">
                                <label htmlFor="tri" className="sr-only">Trier par</label>
                                <select
                                    id="tri"
                                    value={f.tri}
                                    onChange={(e) => maj({ tri: e.target.value })}
                                    className="h-9 rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-3.5 text-[12px] font-semibold text-[var(--st-ink)]"
                                >
                                    {TRIS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                </select>
                                <div className="inline-flex gap-1 rounded-full border border-[var(--st-line)] p-1" role="group" aria-label="Affichage">
                                    {[['grille', 'Grille', HiOutlineViewGrid], ['liste', 'Liste', HiOutlineViewList]].map(([id, nom, Icone]) => (
                                        <button
                                            key={id}
                                            type="button"
                                            aria-pressed={vue === id}
                                            onClick={() => maj({ vue: id })}
                                            className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-colors ${
                                                vue === id
                                                    ? 'bg-[var(--st-forest)] text-[var(--st-on-forest)]'
                                                    : 'text-[var(--st-muted)] hover:text-[var(--st-ink)]'
                                            }`}
                                        >
                                            <Icone size={15} aria-hidden="true" />
                                            {nom}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div
                            className={`mt-6 ${vue === 'grille' ? 'grid gap-5 md:grid-cols-2 xl:grid-cols-3' : 'space-y-4'} ${isFetching && !isLoading ? 'opacity-70' : ''}`}
                        >
                            {isLoading && Array.from({ length: 6 }, (_, i) => (
                                <div key={i} className={`animate-pulse rounded-[1.6rem] bg-[var(--st-clay)] ${vue === 'grille' ? 'h-[28rem]' : 'h-44'}`} />
                            ))}
                            {data?.resultats.map((p) => (
                                <div key={p.id} className="talenta-result">
                                    {vue === 'grille' ? <ProjetCard projet={p} /> : <ProjetLigne projet={p} />}
                                </div>
                            ))}
                        </div>

                        {isError && (
                            <div role="alert" className="mt-6 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-6">
                                <p className="font-display text-xl font-semibold text-[var(--st-ink)]">
                                    Les projets n’ont pas pu être chargés.
                                </p>
                                <p className="mt-2 text-sm text-[var(--st-muted)]">{getApiError(projetsQuery.error)}</p>
                                <button
                                    type="button"
                                    onClick={() => refetch()}
                                    className="st-btn st-btn--cream st-btn--sm mt-4"
                                >
                                    Réessayer
                                </button>
                            </div>
                        )}

                        {!isLoading && !isError && data.total === 0 && (
                            <div className="mt-6 rounded-[1.6rem] bg-[var(--st-sun)] px-6 py-12 text-center">
                                <p className="st-kicker text-[#14231c]/70">Aucun résultat</p>
                                <p className="mx-auto mt-4 max-w-md font-display text-[1.7rem] font-semibold leading-tight text-[#14231c]">
                                    {projets.length
                                        ? 'Aucun projet ne correspond à ces filtres.'
                                        : 'Aucun projet publié pour le moment.'}
                                </p>
                                <p className="mx-auto mt-3 max-w-sm text-sm text-[#14231c]/75">
                                    {projets.length
                                        ? 'Essayez un autre mot-clé, un autre domaine, ou repartez de la liste complète.'
                                        : 'Les projets à soutenir apparaîtront ici dès leur publication.'}
                                </p>
                                {actifs > 0 && (
                                    <button type="button" onClick={reinitialiser} className="st-btn st-btn--ink st-btn--sm mt-6">
                                        {projets.length ? 'Voir tous les projets' : 'Effacer les filtres'}
                                    </button>
                                )}
                            </div>
                        )}

                        {data && data.pages > 1 && (
                            <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
                                <button
                                    type="button"
                                    disabled={data.page <= 1}
                                    onClick={() => maj({ page: data.page - 1 })}
                                    className="st-btn st-btn--cream st-btn--sm"
                                >
                                    Précédent
                                </button>
                                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                                    Page {data.page} / {data.pages}
                                </span>
                                <button
                                    type="button"
                                    disabled={data.page >= data.pages}
                                    onClick={() => maj({ page: data.page + 1 })}
                                    className="st-btn st-btn--cream st-btn--sm"
                                >
                                    Suivant
                                </button>
                            </nav>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
