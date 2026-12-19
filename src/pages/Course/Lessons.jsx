import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlinePlay, HiOutlineLockClosed } from 'react-icons/hi';

import { VIEWPORT, revealGroup, rise, riseSoft } from '../../components/v3/motion.js';

// Lessons.jsx
function Lessons({ list = [], count }) {
 const reduce = useReducedMotion();

 return (
 <motion.section
 id="programme"
 aria-labelledby="programme-titre"
 className="scroll-mt-28"
 {...(reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT, variants: rise })}
 >
 <header className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
 <div>
 <p className="st-kicker text-[var(--st-terra)]">02 — Programme</p>
 <h2
 id="programme-titre"
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 Programme de la formation
 </h2>
 </div>

 <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
 {count ?? list.length} leçons
 </p>
 </header>

 <motion.ul
 {...(reduce ? {} : revealGroup(0.05, 0.06))}
 className="mt-6 space-y-2"
 >
 {list.map((lesson) => (
 <motion.li
 key={lesson.id}
 variants={riseSoft}
 className="st-panel flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5"
 >
 <div className="flex min-w-0 items-center gap-3.5">
 <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--st-clay)] font-mono text-[11px] font-bold text-[var(--st-forest)]">
 {String(lesson.id).padStart(2, '0')}
 </span>
 <div className="min-w-0">
 <h3 className="text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
 {lesson.title}
 </h3>
 <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
 {lesson.duration}
 </p>
 </div>
 </div>

 {lesson.freePreview ? (
 <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--st-sun)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#14231c]">
 <HiOutlinePlay size={11} aria-hidden="true" />
 Extrait
 </span>
 ) : (
 <span
 className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-muted)]"
 title="Réservé aux inscrits"
 >
 <HiOutlineLockClosed size={14} aria-hidden="true" />
 <span className="sr-only">Réservé aux inscrits</span>
 </span>
 )}
 </motion.li>
 ))}
 </motion.ul>
 </motion.section>
 );
}

export default Lessons;
