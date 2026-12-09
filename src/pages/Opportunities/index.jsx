import { Link } from 'react-router-dom';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineOfficeBuilding } from 'react-icons/hi';
import BandeauPage from '../../components/ui/BandeauPage.jsx';
import PanneauFiltres from '../../components/ui/PanneauFiltres.jsx';
import PaginationSimple from '../../components/ui/PaginationSimple.jsx';
import EtatVide from '../../components/ui/EtatVide.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { useFiltresUrl, paginer } from '../../hooks/useFiltresUrl.js';
import { OPPORTUNITES, TYPES_OPPORTUNITE, DOMAINES, joursRestants, jourCourt } from '../../data/offres.js';
import { fcfa } from '../../lib/format.js';

const TAILLE = 6;
const PAYS = [...new Set(OPPORTUNITES.map((o) => o.pays))];
const infoType = (id) => TYPES_OPPORTUNITE.find((t) => t[0] === id);
const GROUPES = [
    { cle: 'domaine', titre: 'Domaine créatif', type: 'liste', tous: 'Tous les domaines', options: DOMAINES.map((d) => [d, d]) },
    { cle: 'pays', titre: 'Pays ou région', type: 'liste', tous: 'Tous les pays', options: PAYS.map((p) => [p, p]) },
    { cle: 'delai', titre: 'Date limite', type: 'radio', tous: 'Toutes les dates', options: [['15', 'Dans les 15 jours'], ['30', 'Dans les 30 jours'], ['60', 'Dans les 60 jours']] },
];

function Delai({ limite }) {
    const j = joursRestants(limite);
    return <Badge ton={j <= 15 ? 'alerte' : 'neutre'}>{j <= 0 ? 'Dernier jour' : `J-${j}`}</Badge>;
}

function OpportuniteCard({ o }) {
    const [, libelle, ton] = infoType(o.type);
    return (
        <article className="flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-lift dark:border-slate-800 dark:bg-slate-900">
            <div className="relative -mx-5 -mt-5">
                <img src={o.image} alt="" loading="lazy" className="aspect-[5/2] w-full object-cover" />
                <span className="absolute left-3 top-3"><Badge ton={ton}>{libelle}</Badge></span>
                <span className="absolute right-3 top-3"><Delai limite={o.limite} /></span>
            </div>
            <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">{o.titre}</h3>
            <p className="line-clamp-2 text-slate-600 dark:text-slate-300">{o.resume}</p>
            <ul className="space-y-1 text-sm text-slate-500 dark:text-slate-400">
                <li className="flex items-center gap-1.5"><HiOutlineOfficeBuilding aria-hidden="true" />{o.organisme}</li>
                <li className="flex items-center gap-1.5"><HiOutlineLocationMarker aria-hidden="true" />{o.pays}</li>
                <li className="flex items-center gap-1.5"><HiOutlineCalendar aria-hidden="true" />Date limite : {jourCourt(o.limite)}</li>
            </ul>
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                <span className="chiffre font-semibold text-slate-900 dark:text-white">{o.montant ? `Jusqu’à ${fcfa(o.montant)}` : 'Sans montant fixé'}</span>
                <Link to={`/opportunities/${o.id}`} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-blue-800 hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-blue-900/40">Voir les détails</Link>
            </div>
        </article>
    );
}

export default function Opportunities() {
    const { valeurs: v, maj, reinitialiser, actifs } = useFiltresUrl({ q: '', type: 'all', domaine: 'all', pays: 'all', delai: 'all' });
    const terme = v.q.trim().toLowerCase();
    const filtrees = OPPORTUNITES
        .filter((o) => v.type === 'all' || o.type === v.type)
        .filter((o) => v.domaine === 'all' || o.domaine === v.domaine)
        .filter((o) => v.pays === 'all' || o.pays === v.pays)
        .filter((o) => v.delai === 'all' || joursRestants(o.limite) <= Number(v.delai))
        .filter((o) => !terme || `${o.titre} ${o.resume} ${o.organisme} ${o.pays}`.toLowerCase().includes(terme))
        .sort((a, b) => new Date(a.limite) - new Date(b.limite));
    const { total, pages, page, resultats } = paginer(filtrees, v.page, TAILLE);
    const echeances = [...OPPORTUNITES].sort((a, b) => new Date(a.limite) - new Date(b.limite)).slice(0, 4);

    return (
        <>
            <BandeauPage image="/img/photos/banniere-opportunites.jpg" titre="Opportunités" texte="Appels à projets, financements, résidences, concours et emplois pour les talents des industries culturelles et créatives africaines.">
                <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Type d’opportunité">
                    {[['all', 'Toutes'], ...TYPES_OPPORTUNITE.map(([id, label]) => [id, `${label}s`.replace('Emploi et stages', 'Emplois et stages')])].map(([id, label]) => (
                        <button key={id} type="button" aria-pressed={v.type === id} onClick={() => maj({ type: id })}
                            className={`h-10 rounded-full border px-4 text-sm font-semibold ${v.type === id ? 'border-amber-400 bg-amber-400 text-slate-950' : 'border-white/30 text-white hover:bg-white/10'}`}>{label}</button>
                    ))}
                </div>
            </BandeauPage>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <section aria-labelledby="echeances" className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <h2 id="echeances" className="font-bold text-slate-900 dark:text-white">Prochaines échéances</h2>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {echeances.map((o) => (
                            <li key={o.id}>
                                <Link to={`/opportunities/${o.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50 dark:hover:bg-slate-800">
                                    <span className="chiffre grid size-12 shrink-0 place-items-center rounded-lg bg-amber-100 text-center text-xs font-bold leading-tight text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">{jourCourt(o.limite)}</span>
                                    <span className="line-clamp-2 text-sm font-semibold text-slate-800 dark:text-slate-100">{o.titre}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
                    <PanneauFiltres groupes={GROUPES} valeurs={v} maj={maj} reinitialiser={reinitialiser} actifs={actifs} placeholder="Rechercher une opportunité…" />
                    <section aria-label="Résultats">
                        <p className="text-sm text-slate-500" aria-live="polite">{total} opportunité{total > 1 ? 's' : ''} trouvée{total > 1 ? 's' : ''} · exemples de démonstration</p>
                        <div className="mt-4 grid gap-6 md:grid-cols-2">{resultats.map((o) => <OpportuniteCard key={o.id} o={o} />)}</div>
                        {total === 0 && <div className="mt-6"><EtatVide titre="Aucune opportunité ne correspond" texte="Retirez un filtre ou élargissez la date limite." action="Voir toutes les opportunités" to="/opportunities" /></div>}
                        <PaginationSimple page={page} pages={pages} onChange={(p) => maj({ page: p })} />
                    </section>
                </div>
            </div>
        </>
    );
}
