import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineDocumentDownload } from 'react-icons/hi';

import { VIEWPORT, rise } from '../../components/v3/motion.js';

// Resources.jsx
function Resources({ docs = [] }) {
 const reduce = useReducedMotion();

 return (
 <motion.section
 id="ressources"
 aria-labelledby="ressources-titre"
 className="scroll-mt-28"
 {...(reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT, variants: rise })}
 >
 <header className="border-t border-[var(--st-line)] pt-6">
 <p className="st-kicker text-[var(--st-terra)]">04 — Ressources</p>
 <h2
 id="ressources-titre"
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 Ressources &amp; supports
 </h2>
 </header>

 <ul className="mt-6 space-y-2">
 {docs.map((doc, idx) => (
 <li
 key={idx}
 className="st-panel flex items-center justify-between gap-4 px-4 py-3.5"
 >
 <span className="flex min-w-0 items-center gap-3">
 <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--st-clay)] text-[var(--st-forest)]">
 <HiOutlineDocumentDownload size={16} aria-hidden="true" />
 </span>
 <span className="min-w-0 truncate text-[13px] font-semibold text-[var(--st-ink)]">
 {doc.name}
 </span>
 </span>

 <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
 {doc.type} · {doc.size}
 </span>
 </li>
 ))}
 </ul>
 </motion.section>
 );
}

export default Resources;
