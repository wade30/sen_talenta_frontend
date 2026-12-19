import { motion, useReducedMotion } from 'framer-motion';

import { VIEWPORT, rise } from '../../components/v3/motion.js';

// Reviews.jsx
function Reviews({ reviews = [], rating, count }) {
 const reduce = useReducedMotion();

 return (
 <motion.section
 id="avis"
 aria-labelledby="avis-titre"
 className="scroll-mt-28"
 {...(reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT, variants: rise })}
 >
 <header className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
 <div>
 <p className="st-kicker text-[var(--st-terra)]">05 — Avis</p>
 <h2
 id="avis-titre"
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 Avis des apprenants
 </h2>
 </div>

 <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
 {rating} / 5
 {count ? ` · ${count} avis` : ''}
 </p>
 </header>

 <ul className="mt-6 space-y-3">
 {reviews.map((rev) => (
 <li key={rev.id} className="st-panel p-5">
 <div className="flex items-center justify-between gap-3">
 <p className="text-[13px] font-semibold text-[var(--st-ink)]">
 {rev.user}
 </p>
 <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-terra)]">
 {rev.rating} / 5
 </p>
 </div>
 <p className="mt-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
 {rev.comment}
 </p>
 </li>
 ))}
 </ul>
 </motion.section>
 );
}

export default Reviews;
