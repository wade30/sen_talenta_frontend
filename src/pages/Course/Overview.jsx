import { motion, useReducedMotion } from 'framer-motion';

import { VIEWPORT, rise } from '../../components/v3/motion.js';

// Overview.jsx
function Overview({ text }) {
 const reduce = useReducedMotion();

 return (
 <motion.section
 id="apercu"
 aria-labelledby="apercu-titre"
 className="scroll-mt-28"
 {...(reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT, variants: rise })}
 >
 <header className="border-t border-[var(--st-line)] pt-6">
 <p className="st-kicker text-[var(--st-terra)]">01 — Aperçu</p>
 <h2
 id="apercu-titre"
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 Aperçu de la formation
 </h2>
 </header>

 <p className="st-prose mt-5 max-w-2xl">{text}</p>
 </motion.section>
 );
}

export default Overview;
