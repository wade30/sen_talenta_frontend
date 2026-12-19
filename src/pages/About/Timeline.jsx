import { motion, useReducedMotion } from 'framer-motion';

import { EASE, revealGroup, rise } from '../../components/v3/motion.js';

const MILESTONES = [
 {
 year: '2021 — 2023',
 title: 'L’éveil associatif',
 desc: 'Initiatives culturelles menées par Fadioum Hip Hop pour la visibilité des artistes locaux.',
 },
 {
 year: '2024 — 2025',
 title: 'La transition technologique',
 desc: 'Alliance avec Univers de la Tech pour concevoir une architecture logicielle dédiée aux créateurs.',
 },
 {
 year: '2026',
 title: 'L’écosystème global',
 desc: 'TALENTA intègre officiellement NAATANGUE IN en tant que vertical fintech et edtech de l’économie créative.',
 },
];

const drawDown = {
 hidden: { scaleY: 0 },
 show: { scaleY: 1, transition: { duration: 1.1, ease: EASE } },
};

/** V3 — frise verticale : le filet terracotta se dessine au scroll. */
export default function Timeline() {
 const reduce = useReducedMotion();

 return (
 <section
 className="st-shell pb-16 pt-12 sm:pb-20 sm:pt-14"
 aria-labelledby="trajectoire-titre"
 >
 <div className="flex flex-col gap-4 border-t border-[var(--st-line)] pt-6 sm:flex-row sm:items-end sm:justify-between">
 <div>
 <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
 <span
 aria-hidden="true"
 className="size-1.5 rotate-45 bg-[var(--st-terra)]"
 />
 La trajectoire
 </p>
 <h2
 id="trajectoire-titre"
 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-semibold leading-[1] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 De l’initiative à l’écosystème.
 </h2>
 </div>
 <p className="max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
 Trois moments qui ont façonné la maison, du collectif local à
 la plateforme nationale.
 </p>
 </div>

 <motion.ol
 {...(reduce ? {} : revealGroup(0.1, 0.14))}
 className="relative mt-10 max-w-3xl border-l border-[var(--st-line)] pl-8 sm:pl-12"
 >
 <motion.span
 aria-hidden="true"
 variants={reduce ? {} : drawDown}
 className="absolute left-0 top-0 h-full w-px origin-top bg-[var(--st-terra)]"
 />

 {MILESTONES.map((milestone) => (
 <motion.li
 key={milestone.year}
 variants={rise}
 className="relative pb-10 last:pb-0"
 >
 <span
 aria-hidden="true"
 className="absolute -left-[2.3125rem] top-1.5 size-2.5 rounded-full bg-[var(--st-terra)] ring-4 ring-[var(--st-bg)] sm:-left-[3.3125rem]"
 />
 <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--st-terra)]">
 {milestone.year}
 </p>
 <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
 {milestone.title}
 </h3>
 <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[var(--st-muted)]">
 {milestone.desc}
 </p>
 </motion.li>
 ))}
 </motion.ol>
 </section>
 );
}
