import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { HiOutlineSearch, HiOutlineViewGrid, HiOutlineViewList, HiOutlineAdjustments } from 'react-icons/hi';
import ProjetCard from '../../components/layouts/ProjetCard.jsx';
import Squelette from '../../components/ui/Squelette.jsx';
import EtatVide from '../../components/ui/EtatVide.jsx';
import BandeauPilote from '../../components/ui/BandeauPilote.jsx';
import Button from '../../components/ui/Button.jsx';
import { SECTEURS } from '@/config/brand.js';
import {etapeProjet, ETAPES, REGIONS} from '@/lib/etape.js';
import { getApiError } from '@/services/api/api.js';
import { getPublicProjects } from '@/services/publicProjects.js';
import BandeauPage from '../../components/ui/BandeauPage.jsx';
import { OPPORTUNITES, COURS } from '@/data/offres.js';
import ProjetLigne from "@/pages/Projects/ProjetLigne.jsx";
import Choix from "@/pages/Projects/Choix.jsx";

const TRIS = [['populaire', 'Les plus soutenus'], ['avancement', 'Les plus avancés'], ['fin', 'Bientôt terminés'], ['recent', 'Les plus récents']];
const CHAMP = 'h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base dark:border-slate-600 dark:bg-slate-900';

/** Filtres, tri, vue et page vivent dans l'URL : la recherche se partage et le bouton retour fonctionne. */
export default function Projects() {
    const [params, setParams] = useSearchParams();
    const [filtresOuverts, setFiltresOuverts] = useState(false);
    const projetsQuery = useQuery({
        queryKey: ['projets-publics'],
        queryFn: getPublicProjects,
    });
    const projets = projetsQuery.data ?? [];
    const isLoading = projetsQuery.isLoading;
    const isFetching = projetsQuery.isFetching;
    const isError = projetsQuery.isError;
    const refetch = projetsQuery.refetch;
    const f = {
        q: params.get('q') ?? '', secteur: params.get('secteur') ?? 'all', etape: params.get('etape') ?? 'all',
        region: params.get('region') ?? 'all', tri: params.get('tri') ?? 'populaire', page: Number(params.get('page') ?? 1), taille: 6,
    };
    const vue = params.get('vue') === 'liste' ? 'liste' : 'grille';
    const tous = projets.length;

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

    const taille = f.taille;
    const total = resultatsFiltres.length;
    const pages = Math.ceil(total / taille);
    const page = Math.min(f.page, Math.max(pages, 1));

    const data = {
        resultats: resultatsFiltres.slice((page - 1) * taille, page * taille),
        total,
        pages,
        page,
    };

    const actifs = ['secteur', 'etape', 'region'].filter((k) => f[k] !== 'all').length + (f.q ? 1 : 0);

    const maj = (patch) => {
        const suivant = new URLSearchParams(params);
        Object.entries({ page: 1, ...patch }).forEach(([k, v]) => (v === '' || v === 'all' || (k === 'page' && v === 1) || (k === 'vue' && v === 'grille') ? suivant.delete(k) : suivant.set(k, v)));
        setParams(suivant, { replace: true });
    };
    const reinitialiser = () => setParams(new URLSearchParams(vue === 'liste' ? { vue } : {}), { replace: true });

    return (
        <>
            <BandeauPage image="/img/photos/banniere-projets.jpg" titre="Tous les projets" texte="Découvrez et soutenez les projets portés par des talents africains.">
                <dl className="mt-6 flex flex-wrap gap-3">
                    {[[tous, 'Projets publiés'], [OPPORTUNITES.length, 'Opportunités'], [COURS.length, 'Formations']].map(([n, l]) => (
                        <div key={l} className="rounded-xl bg-white/10 px-4 py-2"><dt className="sr-only">{l}</dt><dd className="chiffre text-xl font-bold">{n}<span className="ml-2 text-sm font-normal text-slate-200">{l}</span></dd></div>
                    ))}
                </dl>
            </BandeauPage>
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
            <BandeauPilote />

            <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
                <aside aria-label="Filtres">
                    <button type="button" aria-expanded={filtresOuverts} onClick={() => setFiltresOuverts((o) => !o)} className="flex h-11 w-full items-center justify-between rounded-xl border border-slate-300 px-4 font-semibold text-slate-800 lg:hidden dark:border-slate-600 dark:text-slate-100">
                        <span className="inline-flex items-center gap-2"><HiOutlineAdjustments size={20} aria-hidden="true" />Filtres{actifs > 0 && ` (${actifs})`}</span>
                    </button>
                    <div className={`${filtresOuverts ? 'mt-3 block' : 'hidden'} space-y-6 lg:mt-0 lg:block`}>
                        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
                            <HiOutlineSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} aria-hidden="true" />
                            <input type="search" aria-label="Rechercher un projet, un artiste ou une ville" placeholder="Un projet, un artiste…" defaultValue={f.q} onChange={(e) => maj({ q: e.target.value })} className={`${CHAMP} pl-11`} />
                        </form>
                        <fieldset>
                            <legend className="mb-1 font-bold text-slate-900 dark:text-white">Domaine créatif</legend>
                            <Choix nom="secteur" valeur="all" courant={f.secteur} onChange={(v) => maj({ secteur: v })}>Tous les domaines</Choix>
                            {SECTEURS.map((s) => <Choix key={s.id} nom="secteur" valeur={s.id} courant={f.secteur} onChange={(v) => maj({ secteur: v })}>{s.label}</Choix>)}
                        </fieldset>
                        <fieldset>
                            <legend className="mb-1 font-bold text-slate-900 dark:text-white">Étape du projet</legend>
                            <Choix nom="etape" valeur="all" courant={f.etape} onChange={(v) => maj({ etape: v })}>Toutes les étapes</Choix>
                            {ETAPES.map((e) => <Choix key={e.id} nom="etape" valeur={e.id} courant={f.etape} onChange={(v) => maj({ etape: v })}>{e.label}</Choix>)}
                        </fieldset>
                        <div>
                            <label htmlFor="region" className="mb-1 block font-bold text-slate-900 dark:text-white">Région</label>
                            <select id="region" value={f.region} onChange={(e) => maj({ region: e.target.value })} className={CHAMP}>
                                <option value="all">Toutes les régions</option>
                                {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                        <Button variante="contour" taille="sm" onClick={reinitialiser} disabled={actifs === 0}>Réinitialiser les filtres</Button>
                    </div>
                </aside>

                <section aria-label="Résultats">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-slate-500" aria-live="polite">{data ? `${data.total} projet${data.total > 1 ? 's' : ''} trouvé${data.total > 1 ? 's' : ''}` : '\u00a0'}</p>
                        <div className="flex items-center gap-2">
                            <label htmlFor="tri" className="sr-only">Trier par</label>
                            <select id="tri" value={f.tri} onChange={(e) => maj({ tri: e.target.value })} className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm dark:border-slate-600 dark:bg-slate-900">
                                {TRIS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                            </select>
                            <div className="inline-flex overflow-hidden rounded-xl border border-slate-300 dark:border-slate-600" role="group" aria-label="Affichage">
                                {[['grille', 'Grille', HiOutlineViewGrid], ['liste', 'Liste', HiOutlineViewList]].map(([id, nom, Icone]) => (
                                    <button key={id} type="button" aria-pressed={vue === id} onClick={() => maj({ vue: id })} className={`inline-flex h-10 items-center gap-1.5 px-3 text-sm font-semibold ${vue === id ? 'bg-amber-400 text-slate-950' : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'}`}>
                                        <Icone size={18} aria-hidden="true" />{nom}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={`mt-4 ${vue === 'grille' ? 'grid gap-6 md:grid-cols-2 xl:grid-cols-3' : 'space-y-4'} ${isFetching && !isLoading ? 'opacity-70' : ''}`}>
                        {isLoading && Array.from({ length: 6 }, (_, i) => <Squelette key={i} className={vue === 'grille' ? 'h-96' : 'h-44'} />)}
                        {data?.resultats.map((p) => (vue === 'grille' ? <ProjetCard key={p.id} projet={p} /> : <ProjetLigne key={p.id} projet={p} />))}
                    </div>
                    {isError && <div role="alert" className="mt-6 rounded-2xl border border-rose-200 p-6 text-rose-900 dark:border-rose-900 dark:text-rose-100">{getApiError(projetsQuery.error)} <button className="font-semibold underline" onClick={() => refetch()}>Réessayer</button></div>}
                    {!isLoading && !isError && data.total === 0 && <div className="mt-6"><EtatVide titre="Aucun projet ne correspond" texte="Essayez un autre mot-clé ou retirez un filtre." action="Voir tous les projets" to="/projects" /></div>}

                    {data && data.pages > 1 && (
                        <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
                            <Button variante="contour" taille="sm" disabled={f.page <= 1} onClick={() => maj({ page: f.page - 1 })}>Précédent</Button>
                            <span className="chiffre text-sm text-slate-600 dark:text-slate-300">Page {data.page} sur {data.pages}</span>
                            <Button variante="contour" taille="sm" disabled={f.page >= data.pages} onClick={() => maj({ page: f.page + 1 })}>Suivant</Button>
                        </nav>
                    )}
                </section>
            </div>
        </div>
        </>
    );
}
