import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
 HiOutlineSearch,
 HiOutlineAdjustments,
 HiOutlineArrowRight,
 HiOutlineCalendar,
 HiOutlineLocationMarker,
 HiOutlineOfficeBuilding,
 HiOutlineArrowNarrowRight,
} from 'react-icons/hi';
import PageHeader from '../../components/v3/PageHeader.jsx';
import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';
import { useFiltresUrl, paginer } from '../../hooks/useFiltresUrl.js';
import { OPPORTUNITES, TYPES_OPPORTUNITE, DOMAINES, joursRestants, jourCourt } from '../../data/offres.js';
import { fcfa } from '../../lib/format.js';

const TAILLE = 6;
const PAYS = [...new Set(OPPORTUNITES.map((o) => o.pays))];
const infoType = (id) => TYPES_OPPORTUNITE.find((t) => t[0] === id) ?? [id, id];

const LEGENDE =
 'mb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--st-muted)]';

const GROUPES = [
 { cle: 'domaine', titre: 'Domaine créatif', tous: 'Tous les domaines', options: DOMAINES.map((d) => [d, d]) },
 { cle: 'pays', titre: 'Pays ou région', tous: 'Tous les pays', options: PAYS.map((p) => [p, p]) },
 { cle: 'delai', titre: 'Date limite', tous: 'Toutes les dates', options: [['15', 'Dans les 15 jours'], ['30', 'Dans les 30 jours'], ['60', 'Dans les 60 jours']] },
];

function Delai({ limite }) {
 const j = joursRestants(limite);
 const texte = j <= 0 ? 'Dernier jour' : `J-${j}`;

 return (
 <span
 className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
 j <= 15
 ? 'bg-[var(--st-terra)] text-[#fff8ed]'
 : 'bg-[#fbf6e9]/92 text-[#14231c]'
 }`}
 >
 {texte}
 </span>
 );
}

function OpportuniteCard({ o }) {
 const [, libelle] = infoType(o.type);

 return (
 <article className="group st-card st-lift flex h-full flex-col overflow-hidden rounded-[1.6rem] ring-1 ring-[var(--st-line)]">
 <Link
 to={`/opportunities/${o.id}`}
 className="st-zoom relative block aspect-[16/10] overflow-hidden bg-[var(--st-terra)]"
 aria-label={`Voir l’opportunité ${o.titre}`}
 tabIndex={-1}
 >
 <img
 src={o.image}
 alt=""
 loading="lazy"
 className="size-full object-cover"
 onError={(event) => {
 event.currentTarget.style.display = 'none';
 }}
 />

 <span aria-hidden="true" className="st-veil absolute inset-0 opacity-70" />

 <span className="absolute left-4 top-4 rounded-full bg-[var(--st-sun)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#14231c]">
 {libelle}
 </span>

 <span className="absolute right-4 top-4">
 <Delai limite={o.limite} />
 </span>

 <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
 <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fbf6e9]/85">
 {o.pays}
 <span className="mx-1.5 opacity-50">/</span>
 {o.domaine}
 </span>

 <span className="grid size-9 place-items-center rounded-full bg-[var(--st-sun)] text-[#14231c] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
 <HiOutlineArrowRight size={16} aria-hidden="true" />
 </span>
 </span>
 </Link>

 <div className="flex flex-1 flex-col p-5">
 <h3 className="font-display text-[1.3rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--st-ink)]">
 <Link to={`/opportunities/${o.id}`} className="st-underline">
 {o.titre}
 </Link>
 </h3>

 <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
 {o.resume}
 </p>

 <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
 <span className="inline-flex items-center gap-1.5">
 <HiOutlineOfficeBuilding size={13} aria-hidden="true" />
 {o.organisme}
 </span>
 <span className="inline-flex items-center gap-1.5">
 <HiOutlineCalendar size={13} aria-hidden="true" />
 Clôture {jourCourt(o.limite)}
 </span>
 </div>

 <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--st-line)] pt-4">
 <span className="inline-flex items-baseline gap-2">
 <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
 Dotation
 </span>
 <span className="chiffre text-[1.05rem] leading-none text-[var(--st-ink)]">
 {o.montant ? `Jusqu’à ${fcfa(o.montant)}` : 'Sans montant fixé'}
 </span>
 </span>

 <Link
 to={`/opportunities/${o.id}`}
 className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] hover:bg-[var(--st-clay)]"
 aria-label={`Voir les détails de ${o.titre}`}
 >
 <HiOutlineArrowNarrowRight size={16} aria-hidden="true" />
 </Link>
 </div>
 </div>
 </article>
 );
}

export default function Opportunities() {
 const { valeurs: v, maj, reinitialiser, actifs } = useFiltresUrl({ q: '', type: 'all', domaine: 'all', pays: 'all', delai: 'all' });
 const [filtresOuverts, setFiltresOuverts] = useState(false);
 const reduce = useReducedMotion();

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

 const typesFiltres = [
 ['all', 'Toutes'],
 ...TYPES_OPPORTUNITE.map(([id, label]) => [id, `${label}s`.replace('Emploi et stages', 'Emplois et stages')]),
 ];

 return (
 <div className="st-page pb-20">
 <PageHeader
 className="talenta-opportunities-hero"
 titre="Opportunités pour les créateurs"
 texte="Consultez les appels à projets, les bourses, les résidences, les concours et les offres d’emploi."
 fil={[{ label: 'Opportunités' }]}
 image="/img/photos/cours-mode.jpg"
 imageAlt="Portrait de mode en tenue traditionnelle à Accra."
 actions={
 <>
 <Link to="/contact" className="st-btn st-btn--terra">
 Publier une opportunité
 <HiOutlineArrowRight size={16} aria-hidden="true" />
 </Link>
 <Link to="/training" className="st-btn st-btn--cream">
 Voir les formations
 </Link>
 </>
 }
 />

 <div className="st-shell pt-3">
 <motion.section
 aria-labelledby="echeances"
 {...(reduce ? {} : revealGroup(0, 0.08))}
 className="st-forest rounded-xl px-5 py-5 sm:px-7 sm:py-6"
 >
 <div className="border-b border-white/15 pb-4">
 <h2
 id="echeances"
 className="font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-[var(--st-on-forest)] sm:text-2xl"
 >
 Prochaines échéances
 </h2>
 </div>

 <motion.ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
 {echeances.map((o) => (
 <motion.li
 key={o.id}
 variants={riseSoft}
 className="border-b border-white/12 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
 >
 <Link
 to={`/opportunities/${o.id}`}
 className="group flex h-full items-start gap-3.5 px-0 py-4 transition-colors hover:bg-white/5 sm:px-5"
 >
 <span className="min-w-0">
 <span className="block text-sm font-semibold tabular-nums text-[var(--st-sun)]">
 {jourCourt(o.limite)}
 </span>
 <span className="mt-1.5 line-clamp-2 block text-[13px] font-semibold leading-snug text-[var(--st-on-forest)]">
 {o.titre}
 </span>
 </span>
 </Link>
 </motion.li>
 ))}
 </motion.ol>
 </motion.section>

 <div className="pt-16 sm:pt-20">
 <SectionIntro
 kicker="Le catalogue"
 titreId="catalogue-opportunites"
 titre="Rechercher une opportunité"
 texte="Filtrez par type de dispositif, par domaine ou par date de clôture. Chaque fiche détaille les critères, les pièces à fournir et le calendrier."
 action={
 <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
 {total} résultat{total > 1 ? 's' : ''} · exemples de démonstration
 </span>
 }
 />

 <div className="mt-10 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
 <aside aria-label="Filtres" className="lg:sticky lg:top-24 lg:self-start">
 <button
 type="button"
 aria-expanded={filtresOuverts}
 aria-controls="filtres-opportunites"
 onClick={() => setFiltresOuverts((o) => !o)}
 className="talenta-filter-toggle lg:hidden"
 >
 <span className="inline-flex items-center gap-2">
 <HiOutlineAdjustments size={18} aria-hidden="true" />
 Filtres
 {actifs > 0 && (
 <span className="grid size-5 place-items-center rounded-full bg-[var(--st-terra)] text-[10px] text-[#fff8ed]">
 {actifs}
 </span>
 )}
 </span>
 <ChevronDown size={18} aria-hidden="true" className="talenta-disclosure__icon" />
 </button>

 <div id="filtres-opportunites" className={`${filtresOuverts ? 'mt-3 block' : 'hidden'} lg:mt-0 lg:block`}>
 <div className="talenta-filter-panel">
 <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
 <label htmlFor="recherche-opportunites" className="sr-only">
 Rechercher une opportunité, un organisme ou un pays
 </label>
 <HiOutlineSearch
 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--st-muted)]"
 size={17}
 aria-hidden="true"
 />
 <input
 id="recherche-opportunites"
 type="search"
 placeholder="Une bourse, un organisme…"
 value={v.q}
 onChange={(e) => maj({ q: e.target.value })}
 className="st-field st-field--search"
 />
 </form>

 <fieldset className="mt-6">
 <legend className={LEGENDE}>Type de dispositif</legend>
 <div className="flex flex-wrap gap-1.5">
 {typesFiltres.map(([id, label]) => (
 <button
 key={id}
 type="button"
 aria-pressed={v.type === id}
 onClick={() => maj({ type: id })}
 className="st-chip"
 >
 {label}
 </button>
 ))}
 </div>
 </fieldset>

 <fieldset className="mt-6">
 <legend className={LEGENDE}>Domaine créatif</legend>
 <div className="flex flex-wrap gap-1.5">
 {[['all', 'Tous'], ...GROUPES[0].options].map(([id, label]) => (
 <button
 key={id}
 type="button"
 aria-pressed={v.domaine === id}
 onClick={() => maj({ domaine: id })}
 className="st-chip"
 >
 {label}
 </button>
 ))}
 </div>
 </fieldset>

 <div className="mt-6">
 <label htmlFor="pays" className={`block ${LEGENDE}`}>
 Pays ou région
 </label>
 <select
 id="pays"
 value={v.pays}
 onChange={(e) => maj({ pays: e.target.value })}
 className="st-field"
 >
 <option value="all">Tous les pays</option>
 {PAYS.map((p) => (
 <option key={p} value={p}>{p}</option>
 ))}
 </select>
 </div>

 <fieldset className="mt-6">
 <legend className={LEGENDE}>Date limite</legend>
 <div className="flex flex-wrap gap-1.5">
 {[['all', 'Toutes'], ...GROUPES[2].options].map(([id, label]) => (
 <button
 key={id}
 type="button"
 aria-pressed={v.delai === id}
 onClick={() => maj({ delai: id })}
 className="st-chip"
 >
 {label}
 </button>
 ))}
 </div>
 </fieldset>

 <button
 type="button"
 onClick={reinitialiser}
 disabled={actifs === 0}
 className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full border border-[var(--st-line)] text-[12px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:opacity-40"
 >
 Réinitialiser les filtres
 </button>
 </div>

 <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-[var(--st-muted)]">
 <HiOutlineLocationMarker size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
 Les dates sont relatives : aucune opportunité n’est jamais expirée.
 </p>
 </div>
 </aside>

 <section aria-label="Résultats" aria-live="polite">
 {total > 0 ? (
 <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
 {resultats.map((o) => (
 <li key={o.id} className="talenta-result h-full">
 <OpportuniteCard o={o} />
 </li>
 ))}
 </ul>
 ) : (
 <div className="rounded-[1.6rem] bg-[var(--st-sun)] px-6 py-12 text-center">
 <p className="st-kicker text-[#14231c]/70">Aucun résultat</p>
 <p className="mx-auto mt-4 max-w-md font-display text-[1.7rem] font-semibold leading-tight text-[#14231c]">
 Aucune opportunité ne correspond à ces filtres.
 </p>
 <p className="mx-auto mt-3 max-w-sm text-sm text-[#14231c]/75">
 Retirez un filtre ou élargissez la date limite pour retrouver l’ensemble des appels.
 </p>
 <button
 type="button"
 onClick={reinitialiser}
 className="st-btn st-btn--ink st-btn--sm mt-6"
 >
 Voir toutes les opportunités
 </button>
 </div>
 )}

 {pages > 1 && (
 <nav className="mt-10 flex flex-wrap items-center justify-center gap-3" aria-label="Pagination">
 <button
 type="button"
 disabled={page <= 1}
 onClick={() => maj({ page: page - 1 })}
 className="st-btn st-btn--cream st-btn--sm"
 >
 Précédent
 </button>
 <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
 Page {page} / {pages}
 </span>
 <button
 type="button"
 disabled={page >= pages}
 onClick={() => maj({ page: page + 1 })}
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

 <div className="st-shell pt-16 sm:pt-20">
 <SectionIntro
 kicker="Vous financez"
 titreId="publier-opportunite"
 titre={<>Une bourse à ouvrir ?<br />Un appel à publier ?</>}
 texte="Institutions, fondations, studios : publiez votre dispositif auprès des créatifs et entrepreneurs de la plateforme. L’équipe vérifie chaque annonce avant sa mise en ligne."
 action={
 <Link to="/contact" className="st-btn st-btn--forest st-btn--sm">
 Publier une opportunité
 <HiOutlineArrowRight size={15} aria-hidden="true" />
 </Link>
 }
 />
 </div>
 </div>
 );
}
