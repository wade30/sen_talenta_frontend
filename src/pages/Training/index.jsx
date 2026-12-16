import { useState } from 'react';
import { ArrowUpRight, CalendarDays, ChevronDown, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
 HiOutlineAdjustments,
 HiOutlineArrowRight,
 HiOutlineSearch,
} from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';
import { useFiltresUrl, paginer } from '../../hooks/useFiltresUrl.js';
import {
 COURS,
 WEBINAIRES,
 DOMAINES_FORMATION,
 NIVEAUX,
 FORMATS,
} from '../../data/offres.js';
import CourseCard from './CourseCard.jsx';
import Pagination from './Pagination.jsx';
import './webinaires.css';

const TAILLE = 6;
const CHAMP = 'st-field';
const LEGENDE =
 'mb-2.5 block text-sm font-semibold text-[var(--st-muted)]';
const DOMAINES = DOMAINES_FORMATION.filter((d) => d !== 'Autre');
const [WEBINAIRE_EN_VEDETTE, ...WEBINAIRES_SUIVANTS] = [...WEBINAIRES].sort((a, b) => a.dans - b.dans);
const DATE_WEBINAIRE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const DATE_AGENDA = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const dateWebinaire = (reference, webinaire) => new Date(reference + webinaire.dans * 86_400_000);

function AgendaWebinaires({ dateReference, reduce }) {
 if (!WEBINAIRE_EN_VEDETTE) return null;

 const dateVedette = dateWebinaire(dateReference, WEBINAIRE_EN_VEDETTE);

 return (
 <section id="webinaires" aria-labelledby="webinaires-titre" className="talenta-webinaires talenta-tisse">
 <header className="talenta-webinaires__entete">
 <div>
 <h2 id="webinaires-titre">Prochains webinaires</h2>
 <p>Programme de démonstration</p>
 </div>
 <Link to="/events" className="st-btn st-btn--cream talenta-webinaires__agenda">
 Tous les événements <ArrowUpRight size={17} aria-hidden="true" />
 </Link>
 </header>

 <div className="talenta-webinaires__programme">
 <motion.article
 className="talenta-webinaires__vedette"
 initial={reduce ? false : { opacity: 0.82, y: 8 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, amount: 0.15 }}
 transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
 >
 <img
 className="talenta-webinaires__photo"
 src="/img/photos/cours-entrepreneuriat.jpg"
 alt=""
 width="1200"
 height="800"
 loading="lazy"
 decoding="async"
 />
 <div className="talenta-webinaires__fiche talenta-tisse talenta-tisse--foret">
 <time dateTime={dateVedette.toISOString().slice(0, 10)}>
 <CalendarDays size={16} aria-hidden="true" />
 {DATE_WEBINAIRE.format(dateVedette)}
 </time>
 <h3>{WEBINAIRE_EN_VEDETTE.titre}</h3>
 <p className="talenta-webinaires__horaire">
 <span>Avec {WEBINAIRE_EN_VEDETTE.intervenant}</span>
 <span><Clock3 size={15} aria-hidden="true" />{WEBINAIRE_EN_VEDETTE.heure}</span>
 </p>
 </div>
 </motion.article>

 {WEBINAIRES_SUIVANTS.length > 0 && (
 <div className="talenta-webinaires__suite">
 <h3>À suivre</h3>
 <ul>
 {WEBINAIRES_SUIVANTS.map((webinaire) => {
 const date = dateWebinaire(dateReference, webinaire);
 const [jour, mois] = DATE_AGENDA.format(date).split(/\s+/);

 return (
 <li key={webinaire.id}>
 <time dateTime={date.toISOString().slice(0, 10)}>
 <span>{jour}</span> <span>{mois}</span>
 </time>
 <div>
 <h4>{webinaire.titre}</h4>
 <p className="talenta-webinaires__horaire">
 <span>Avec {webinaire.intervenant}</span>
 <span><Clock3 size={14} aria-hidden="true" />{webinaire.heure}</span>
 </p>
 </div>
 </li>
 );
 })}
 </ul>
 </div>
 )}
 </div>
 </section>
 );
}

export default function Training() {
 const { valeurs: v, maj, reinitialiser, actifs } = useFiltresUrl({
 q: '',
 domaine: 'all',
 niveau: 'all',
 format: 'all',
 prix: 'all',
 });
 const [filtresOuverts, setFiltresOuverts] = useState(false);
 const [dateReference] = useState(Date.now);
 const reduce = useReducedMotion();

 const terme = v.q.trim().toLowerCase();
 const filtres = COURS.filter((c) => v.domaine === 'all' || c.domaine === v.domaine)
 .filter((c) => v.niveau === 'all' || c.niveau === v.niveau)
 .filter((c) => v.format === 'all' || c.format === v.format)
 .filter((c) => v.prix === 'all' || (v.prix === 'gratuit' ? c.prix === 0 : c.prix > 0))
 .filter(
 (c) =>
 !terme ||
 `${c.titre} ${c.formateur} ${c.domaine}`.toLowerCase().includes(terme)
 );
 const { total, pages, page, resultats } = paginer(filtres, v.page, TAILLE);

 return (
 <div className="st-page pb-20">
 <PageHeader
 titre="Formations et ateliers"
 texte="Trouvez une formation pour votre métier ou votre projet. Parcourez les cours par domaine ou par format."
 fil={[{ label: 'Academy' }]}
 actions={
 <>
 <Link to="/contact" className="st-btn st-btn--terra">
 Proposer un cours
 <HiOutlineArrowRight size={16} aria-hidden="true" />
 </Link>
 <a href="#webinaires" className="st-btn st-btn--cream">
 Voir les webinaires
 </a>
 </>
 }
 image="/img/editorial/ceramique-dakar.webp"
 imageAlt="Un artisan travaille les motifs d’une poterie au Village des Arts de Dakar"
 />

 <div className="st-shell">
 <div className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-10">
 <aside
 aria-label="Filtres"
 className="lg:sticky lg:top-24 lg:self-start"
 >
 <button
 type="button"
 aria-expanded={filtresOuverts}
 aria-controls="filtres-formations"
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

 <div
 id="filtres-formations"
 className={`${
 filtresOuverts ? 'mt-3 block' : 'hidden'
 } lg:mt-0 lg:block`}
 >
 <div className="talenta-filter-panel">
 <form
 role="search"
 onSubmit={(e) => e.preventDefault()}
 className="relative"
 >
 <label htmlFor="recherche-formation" className="sr-only">
 Rechercher une formation ou un formateur
 </label>
 <HiOutlineSearch
 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--st-muted)]"
 size={17}
 aria-hidden="true"
 />
 <input
 id="recherche-formation"
 type="search"
 placeholder="Une formation, un formateur…"
 value={v.q}
 onChange={(e) => maj({ q: e.target.value })}
 className={`${CHAMP} st-field--search`}
 />
 </form>

 <fieldset className="mt-6">
 <legend className={LEGENDE}>Domaine</legend>
 <div className="flex flex-wrap gap-1.5">
 <button
 type="button"
 aria-pressed={v.domaine === 'all'}
 onClick={() => maj({ domaine: 'all' })}
 className="st-chip"
 >
 Toutes
 </button>
 {DOMAINES.map((d) => (
 <button
 key={d}
 type="button"
 aria-pressed={v.domaine === d}
 onClick={() => maj({ domaine: d })}
 className="st-chip"
 >
 {d}
 </button>
 ))}
 </div>
 </fieldset>

 <div className="mt-6">
 <label htmlFor="niveau" className={LEGENDE}>
 Niveau
 </label>
 <select
 id="niveau"
 value={v.niveau}
 onChange={(e) => maj({ niveau: e.target.value })}
 className={CHAMP}
 >
 <option value="all">Tous les niveaux</option>
 {NIVEAUX.map((n) => (
 <option key={n} value={n}>
 {n}
 </option>
 ))}
 </select>
 </div>

 <div className="mt-4">
 <label htmlFor="format" className={LEGENDE}>
 Format
 </label>
 <select
 id="format"
 value={v.format}
 onChange={(e) => maj({ format: e.target.value })}
 className={CHAMP}
 >
 <option value="all">Tous les formats</option>
 {FORMATS.map(([id, label]) => (
 <option key={id} value={id}>
 {label}
 </option>
 ))}
 </select>
 </div>

 <fieldset className="mt-6">
 <legend className={LEGENDE}>Tarif</legend>
 <div className="flex flex-wrap gap-1.5">
 {[
 ['all', 'Tout'],
 ['gratuit', 'Gratuit'],
 ['payant', 'Payant'],
 ].map(([id, label]) => (
 <button
 key={id}
 type="button"
 aria-pressed={v.prix === id}
 onClick={() => maj({ prix: id })}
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
 </div>
 </aside>

 <section aria-label="Formations">
 <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--st-line)] pb-4">
 <p
 className="text-[13px] text-[var(--st-muted)]"
 aria-live="polite"
 >
 {total} formation{total > 1 ? 's' : ''} disponible
 {total > 1 ? 's' : ''} · exemples de démonstration
 </p>
 <span className="st-kicker text-[var(--st-muted)]">
 {page} / {pages}
 </span>
 </div>

 {total === 0 ? (
 <div className="mt-6 rounded-[1.6rem] bg-[var(--st-sun)] px-6 py-12 text-center">
 <p className="st-kicker text-[#14231c]/70">Aucun résultat</p>
 <p className="mx-auto mt-4 max-w-md font-display text-[1.7rem] font-semibold leading-tight text-[#14231c]">
 Aucune formation ne correspond à ces filtres.
 </p>
 <p className="mx-auto mt-3 max-w-sm text-sm text-[#14231c]/75">
 Retirez un filtre ou repartez du catalogue complet.
 </p>
 <button
 type="button"
 onClick={reinitialiser}
 className="st-btn st-btn--ink st-btn--sm mt-6"
 >
 Voir toutes les formations
 </button>
 </div>
 ) : (
 <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
 {resultats.map((c) => (
 <li key={c.id} className="talenta-result h-full">
 <CourseCard course={c} />
 </li>
 ))}
 </ul>
 )}

 <Pagination
 currentPage={page}
 totalPages={pages}
 onPageChange={(p) => maj({ page: p })}
 />
 </section>
 </div>

 <AgendaWebinaires dateReference={dateReference} reduce={reduce} />
 </div>
 </div>
 );
}
