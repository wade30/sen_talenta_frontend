import { Link } from 'react-router-dom';
import { HiOutlineClock, HiOutlineVideoCamera } from 'react-icons/hi';
import { avatarDe } from '../../lib/avatar.js';
import BandeauPage from '../../components/ui/BandeauPage.jsx';
import PanneauFiltres from '../../components/ui/PanneauFiltres.jsx';
import PaginationSimple from '../../components/ui/PaginationSimple.jsx';
import EtatVide from '../../components/ui/EtatVide.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { useFiltresUrl, paginer } from '../../hooks/useFiltresUrl.js';
import { COURS, WEBINAIRES, DOMAINES_FORMATION, NIVEAUX, FORMATS, jourCourt } from '../../data/offres.js';
import { fcfa } from '../../lib/format.js';

const TAILLE = 6;
const libelleFormat = (id) => FORMATS.find((f) => f[0] === id)?.[1] ?? id;
const GROUPES = [
    { cle: 'niveau', titre: 'Niveau', type: 'radio', tous: 'Tous les niveaux', options: NIVEAUX.map((n) => [n, n]) },
    { cle: 'format', titre: 'Format', type: 'radio', tous: 'Tous les formats', options: FORMATS },
    { cle: 'prix', titre: 'Tarif', type: 'radio', tous: 'Gratuit et payant', options: [['gratuit', 'Gratuit'], ['payant', 'Payant']] },
];

function CoursCard({ c }) {
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift dark:border-slate-800 dark:bg-slate-900">
            <Link to={`/training/${c.id}`} className="relative block" aria-label={`Voir la formation ${c.titre}`}>
                <img src={c.image} alt="" loading="lazy" className="aspect-[5/2] w-full object-cover" />
                <span className="absolute left-3 top-3"><Badge ton="bissap">{c.domaine}</Badge></span>
            </Link>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white"><Link to={`/training/${c.id}`} className="hover:text-blue-700 dark:hover:text-blue-300">{c.titre}</Link></h3>
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><img src={avatarDe(c.formateur)} alt="" className="size-7 rounded-full object-cover" />{c.formateur}</p>
                <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"><HiOutlineClock aria-hidden="true" />{c.duree} · {c.niveau} · {libelleFormat(c.format)}</p>
                <div className="mt-auto flex items-center justify-between pt-1">
                    {c.prix === 0 ? <Badge ton="succes">Gratuit</Badge> : <span className="chiffre font-bold text-slate-900 dark:text-white">{fcfa(c.prix)}</span>}
                    <Link to={`/training/${c.id}`} className="text-sm font-semibold text-blue-800 hover:underline dark:text-blue-200">Voir la formation</Link>
                </div>
            </div>
        </article>
    );
}

export default function Training() {
    const { valeurs: v, maj, reinitialiser, actifs } = useFiltresUrl({ q: '', domaine: 'all', niveau: 'all', format: 'all', prix: 'all' });
    const terme = v.q.trim().toLowerCase();
    const filtres = COURS
        .filter((c) => v.domaine === 'all' || c.domaine === v.domaine)
        .filter((c) => v.niveau === 'all' || c.niveau === v.niveau)
        .filter((c) => v.format === 'all' || c.format === v.format)
        .filter((c) => v.prix === 'all' || (v.prix === 'gratuit' ? c.prix === 0 : c.prix > 0))
        .filter((c) => !terme || `${c.titre} ${c.formateur} ${c.domaine}`.toLowerCase().includes(terme));
    const { total, pages, page, resultats } = paginer(filtres, v.page, TAILLE);

    return (
        <>
            <BandeauPage image="/img/photos/banniere-academy.jpg" titre="SEN TALENTA Academy" texte="Des formations, des ressources et des outils pour développer vos talents et vos projets dans les industries culturelles et créatives africaines.">
                <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Domaine">
                    {[['all', 'Toutes'], ...DOMAINES_FORMATION.map((d) => [d, d])].map(([id, label]) => (
                        <button key={id} type="button" aria-pressed={v.domaine === id} onClick={() => maj({ domaine: id })}
                            className={`h-10 rounded-full border px-4 text-sm font-semibold ${v.domaine === id ? 'border-amber-400 bg-amber-400 text-slate-950' : 'border-white/30 text-white hover:bg-white/10'}`}>{label}</button>
                    ))}
                </div>
            </BandeauPage>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
                    <PanneauFiltres groupes={GROUPES} valeurs={v} maj={maj} reinitialiser={reinitialiser} actifs={actifs} placeholder="Rechercher une formation ou un formateur…" />
                    <section aria-label="Formations">
                        <p className="text-sm text-slate-500" aria-live="polite">{total} formation{total > 1 ? 's' : ''} disponible{total > 1 ? 's' : ''} · exemples de démonstration</p>
                        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{resultats.map((c) => <CoursCard key={c.id} c={c} />)}</div>
                        {total === 0 && <div className="mt-6"><EtatVide titre="Aucune formation ne correspond" texte="Retirez un filtre pour voir toutes les formations." action="Voir toutes les formations" to="/training" /></div>}
                        <PaginationSimple page={page} pages={pages} onChange={(p) => maj({ page: p })} />
                    </section>
                </div>

                <section aria-labelledby="webinaires" className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <h2 id="webinaires" className="text-xl font-extrabold text-slate-900 dark:text-white">Prochains webinaires</h2>
                    <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                        {WEBINAIRES.map((w) => {
                            const date = new Date(Date.now() + w.dans * 86_400_000).toISOString();
                            return (
                                <li key={w.id} className="flex flex-wrap items-center gap-4 py-3">
                                    <span className="chiffre grid size-14 shrink-0 place-items-center rounded-lg bg-amber-100 text-center text-sm font-bold leading-tight text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">{jourCourt(date)}</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold text-slate-900 dark:text-white">{w.titre}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Avec {w.intervenant} · {w.heure}</p>
                                    </div>
                                    {w.direct ? <Badge ton="alerte"><HiOutlineVideoCamera aria-hidden="true" />En direct</Badge> : <Badge>À venir</Badge>}
                                </li>
                            );
                        })}
                    </ul>
                    <div className="mt-4"><Button to="/events" variante="contour" taille="sm">Voir tous les événements</Button></div>
                </section>
            </div>
        </>
    );
}
