import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';
import { BRAND } from '../../config/brand.js';

/** V3 — les origines : un texte court, un filet, les noms des porteurs. */
export default function History() {
 const reduce = useReducedMotion();

 return (
 <section
 className="st-shell pt-16 sm:pt-20"
 aria-labelledby="histoire-titre"
 >
 <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
 <div className="min-w-0 lg:col-span-5">
 <SectionIntro
 kicker="04 — Origines"
 titreId="histoire-titre"
 titre="Notre histoire."
 />
 </div>

 <motion.div
 {...(reduce ? {} : revealGroup(0.05, 0.09))}
 className="min-w-0 lg:col-span-7"
 >
 <motion.p
 variants={riseSoft}
 className="max-w-2xl text-[15px] leading-relaxed text-[var(--st-muted)] sm:text-base"
 >
 Né d’une volonté commune d’institutionnels et de
 professionnels du secteur créatif, Naatangue a vu le jour
 pour pallier le déficit d’accès aux financements et
 structurer la chaîne de valeur culturelle régionale.
 </motion.p>

 <motion.p
 variants={riseSoft}
 className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[var(--st-muted)]"
 >
 Porté par{' '}
 <span className="text-[var(--st-ink)]">
 {BRAND.porteurs.join(' et ')}
 </span>
 </motion.p>
 </motion.div>
 </div>
 </section>
 );
}
