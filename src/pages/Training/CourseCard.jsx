import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineUser } from 'react-icons/hi';

import { avatarDe } from '../../lib/avatar.js';
import { fcfa } from '../../lib/format.js';
import { FORMATS } from '../../data/offres.js';

const libelleFormat = (id) => FORMATS.find((f) => f[0] === id)?.[1] ?? id;

/**
 * Carte formation V3 : photo 16/9, catégorie en mono, titre Fraunces,
 * durée et format en pied, flèche d'action.
 * Accepte les deux formes de données utilisées dans le projet
 * (`titre/domaine/duree` du catalogue et `title/category/duration`).
 */
export default function CourseCard({ course, onSelect, isSelected = false }) {
 if (!course) return null;

 const titre = course.titre ?? course.title ?? 'Formation';
 const categorie = course.domaine ?? course.category ?? 'Academy';
 const duree = course.duree ?? course.duration ?? '';
 const niveau = course.niveau ?? course.level ?? '';
 const format = course.format ? libelleFormat(course.format) : '';
 const formateur = course.formateur ?? course.instructor ?? '';
 const image = course.image || '/img/photos/cours-musique.jpg';

 const prix = course.prix;
 const libellePrix =
 typeof prix === 'number'
 ? prix === 0
 ? 'Gratuit'
 : fcfa(prix)
 : course.price || '';
 const gratuit = typeof prix === 'number' ? prix === 0 : /gratuit/i.test(libellePrix);

 return (
 <article
 className={`st-card st-lift group flex h-full flex-col overflow-hidden rounded-[1.6rem] ${
 isSelected
 ? 'ring-2 ring-[var(--st-forest)]'
 : 'ring-1 ring-[var(--st-line)]'
 }`}
 >
 <div className="st-zoom relative aspect-[16/9] overflow-hidden bg-[var(--st-clay)]">
 <img
 src={image}
 alt=""
 loading="lazy"
 className="size-full object-cover"
 onError={(event) => {
 event.currentTarget.onerror = null;
 event.currentTarget.src = '/img/photos/cours-musique.jpg';
 }}
 />

 {niveau && (
 <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#14231c] backdrop-blur">
 {niveau}
 </span>
 )}

 {libellePrix && (
 <span
 className={`absolute right-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
 gratuit
 ? 'bg-[var(--st-sun)] text-[#14231c]'
 : 'bg-[#14231c]/85 text-[#fbf6e9] backdrop-blur'
 }`}
 >
 {libellePrix}
 </span>
 )}
 </div>

 <div className="flex flex-1 flex-col p-5">
 <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-terra)]">
 {categorie}
 </p>

 <h3 className="mt-2 font-display text-[1.25rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--st-ink)]">
 <Link to={`/training/${course.id}`} className="st-underline">
 {titre}
 </Link>
 </h3>

 {formateur && (
 <p className="mt-3 flex items-center gap-2 text-[12px] text-[var(--st-muted)]">
 <img
 src={avatarDe(formateur)}
 alt=""
 loading="lazy"
 className="size-6 shrink-0 rounded-full object-cover ring-1 ring-[var(--st-line)]"
 />
 <span className="min-w-0 truncate">{formateur}</span>
 </p>
 )}

 <div className="mt-auto border-t border-[var(--st-line)] pt-4">
 <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
 <span className="inline-flex items-center gap-1.5">
 <HiOutlineClock size={13} aria-hidden="true" />
 {duree}
 </span>
 {format && (
 <>
 <span aria-hidden="true" className="opacity-40">
 /
 </span>
 <span className="inline-flex items-center gap-1.5">
 <HiOutlineUser size={13} aria-hidden="true" />
 {format}
 </span>
 </>
 )}
 </p>

 <div className="mt-3">
 {onSelect ? (
 <button
 type="button"
 onClick={onSelect}
 aria-pressed={isSelected}
 className={`st-btn st-btn--sm w-full ${
 isSelected ? 'st-btn--forest' : 'st-btn--cream'
 }`}
 >
 {isSelected ? 'Masquer les détails' : "S'inscrire / Suivre"}
 </button>
 ) : (
 <Link
 to={`/training/${course.id}`}
 className="st-btn st-btn--cream st-btn--sm w-full"
 >
 Voir la formation
 <HiOutlineArrowRight size={15} aria-hidden="true" />
 </Link>
 )}
 </div>
 </div>
 </div>
 </article>
 );
}
