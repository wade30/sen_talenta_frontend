import { motion, useReducedMotion } from 'framer-motion';

import { VIEWPORT, rise } from '../../components/v3/motion.js';
import { initiales } from '../../lib/format.js';

// Instructor.jsx
function Instructor({ data }) {
 const reduce = useReducedMotion();

 return (
 <motion.section
 id="formateur"
 aria-labelledby="formateur-titre"
 className="scroll-mt-28"
 {...(reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT, variants: rise })}
 >
 <header className="border-t border-[var(--st-line)] pt-6">
 <p className="st-kicker text-[var(--st-terra)]">03 — Formateur</p>
 <h2
 id="formateur-titre"
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 Qui enseigne
 </h2>
 </header>

 <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
 <div className="st-arch-sm grid size-24 shrink-0 place-items-center overflow-hidden bg-[var(--st-clay)] ring-1 ring-[var(--st-line)]">
 <span className="chiffre text-[2rem] text-[var(--st-forest)]">
 {initiales(data.name)}
 </span>
 </div>

 <div className="min-w-0">
 <h3 className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
 {data.name}
 </h3>
 <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-terra)]">
 {data.role}
 </p>
 <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[var(--st-muted)]">
 {data.bio}
 </p>
 </div>
 </div>
 </motion.section>
 );
}

export default Instructor;
