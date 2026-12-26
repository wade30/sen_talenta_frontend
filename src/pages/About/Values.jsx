import { motion, useReducedMotion } from 'framer-motion';
import {
 HiOutlineShieldCheck,
 HiOutlineUserGroup,
 HiOutlineGlobeAlt,
} from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, rise } from '../../components/v3/motion.js';

const VALUES = [
 {
 title: 'Transparence',
 desc: 'Rendre les étapes du financement et les conditions de contribution faciles à comprendre.',
 icon: <HiOutlineShieldCheck size={22} aria-hidden="true" />,
 },
 {
 title: 'Inclusion',
 desc: 'Faciliter l’accès des talents d’Afrique aux formations, aux ressources et aux opportunités.',
 icon: <HiOutlineUserGroup size={22} aria-hidden="true" />,
 },
 {
 title: 'Impact collectif',
 desc: 'Rassembler les communautés locales et la diaspora autour des projets culturels.',
 icon: <HiOutlineGlobeAlt size={22} aria-hidden="true" />,
 },
];

/** V3 — les trois piliers en cartes galerie, numérotées comme un accrochage. */
export default function Values() {
 const reduce = useReducedMotion();

 return (
 <section
 className="st-shell py-16 sm:py-20"
 aria-labelledby="valeurs-titre"
 >
 <SectionIntro
 titreId="valeurs-titre"
 titre="Les principes qui nous guident"
 />

 <motion.ul
 {...(reduce ? {} : revealGroup(0.05, 0.09))}
 className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
 >
 {VALUES.map((valeur) => (
 <motion.li
 key={valeur.title}
 variants={rise}
 className="st-card st-lift flex flex-col rounded-[1.75rem] p-6 ring-1 ring-[var(--st-line)] sm:p-7"
 >
 <div className="flex items-center justify-between gap-4">
 <span className="grid size-11 place-items-center rounded-full bg-[var(--st-clay)] text-[var(--st-terra)]">
 {valeur.icon}
 </span>
 </div>

 <h3 className="mt-6 font-display text-[1.55rem] font-semibold leading-none tracking-[-0.025em] text-[var(--st-ink)]">
 {valeur.title}
 </h3>
 <p className="mt-3 text-[13px] leading-relaxed text-[var(--st-muted)]">
 {valeur.desc}
 </p>
 </motion.li>
 ))}
 </motion.ul>
 </section>
 );
}
