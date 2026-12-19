import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, rise } from '../../components/v3/motion.js';

const TEAM = [
 {
 name: 'Amadou Diop',
 role: 'Directeur de l’incubateur',
 avatar: '/img/avatars/a2.jpg',
 },
 {
 name: 'Fatou Kiné Ndiaye',
 role: 'Responsable programmes EdTech',
 avatar: '/img/avatars/a1.jpg',
 },
 {
 name: 'Ibrahima Kane',
 role: 'Coordinateur alliances & diaspora',
 avatar: '/img/avatars/a4.jpg',
 },
];

/** V3 — portraits en arche, décalés comme un accrochage. */
export default function Team() {
 const reduce = useReducedMotion();

 return (
 <section
 className="st-shell py-16 sm:py-20"
 aria-labelledby="equipe-titre"
 >
 <SectionIntro
 kicker="05 — Gouvernance"
 titreId="equipe-titre"
 titre="Les fonctions de l’équipe"
 texte="Trois fonctions, de l’incubation à la relation avec la diaspora. Portraits d’illustration."
 />

 <motion.ul
 {...(reduce ? {} : revealGroup(0.05, 0.11))}
 className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
 >
 {TEAM.map((member, i) => (
 <motion.li
 key={member.name}
 variants={rise}
 className={i % 2 === 1 ? 'lg:mt-10' : ''}
 >
 <article className="group">
 <div className="st-arch relative aspect-[4/5] overflow-hidden bg-[var(--st-clay)] ring-1 ring-black/5 dark:ring-white/10">
 <img
 src={member.avatar}
 alt="Portrait d’illustration"
 loading="lazy"
 className="size-full object-cover"
 />
 <span
 aria-hidden="true"
 className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#08291f]/45 to-transparent"
 />
 <span className="absolute bottom-4 left-4 rounded-full bg-[#08291f]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#fbf6e9] backdrop-blur">
 {String(i + 1).padStart(2, '0')}
 </span>
 </div>

 <h3 className="mt-4 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
 {member.name}
 </h3>
 <p className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[var(--st-terra)]">
 {member.role}
 </p>
 </article>
 </motion.li>
 ))}
 </motion.ul>
 </section>
 );
}
