import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
    HiOutlineLocationMarker,
    HiOutlineBriefcase,
    HiOutlineArrowRight,
    HiOutlineMail,
} from 'react-icons/hi';

import { rise, riseSoft, zoomIn } from '../../components/v3/motion.js';

export default function Hero({ talent }) {
    const reduce = useReducedMotion();
    const disponible = talent.availability === 'Disponible';
    const groupe = reduce
        ? {}
        : {
              initial: 'hidden',
              animate: 'show',
              variants: {
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08 } },
              },
          };

    return (
        <header className="grid gap-10 border-b border-[var(--st-line)] pt-10 pb-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <motion.div {...groupe} className="min-w-0 lg:col-span-7">
                <motion.div variants={riseSoft} className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--st-clay)] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                        Profil de démonstration
                    </span>
                    <span
                        className={`rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                            disponible
                                ? 'bg-[var(--st-sun)] text-[#14231c]'
                                : 'border border-[var(--st-line)] text-[var(--st-muted)]'
                        }`}
                    >
                        {talent.availability}
                    </span>
                </motion.div>

                <motion.h1
                    variants={rise}
                    className="mt-5 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-[var(--st-ink)]"
                >
                    {talent.name}
                </motion.h1>

                <motion.p
                    variants={riseSoft}
                    className="mt-3 text-[15px] font-semibold text-[var(--st-terra)] sm:text-[17px]"
                >
                    {talent.role}
                </motion.p>

                <motion.div
                    variants={riseSoft}
                    className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[var(--st-muted)]"
                >
                    <span className="inline-flex items-center gap-2">
                        <HiOutlineLocationMarker size={15} aria-hidden="true" />
                        {talent.location}
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <HiOutlineBriefcase size={15} aria-hidden="true" />
                        6 ans d’expérience
                    </span>
                </motion.div>

                <motion.div variants={riseSoft} className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                    <a href="#contact-talent" className="st-btn st-btn--terra">
                        <HiOutlineMail size={16} aria-hidden="true" />
                        Proposer une collaboration
                    </a>
                    <Link to="/projects" className="st-btn st-btn--cream">
                        Voir les projets
                        <HiOutlineArrowRight size={15} aria-hidden="true" />
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                {...(reduce ? {} : { initial: 'hidden', animate: 'show', variants: zoomIn })}
                className="relative lg:col-span-5"
            >
                <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-3 hidden size-40 rounded-[2rem] bg-[var(--st-sun)] lg:block"
                />

                <div className="st-arch relative aspect-[4/5] overflow-hidden bg-[var(--st-clay)] ring-1 ring-black/5 sm:aspect-[4/4.4] dark:ring-white/10">
                    {talent.avatar ? (
                        <img
                            src={talent.avatar}
                            alt="Portrait d’illustration"
                            className="size-full object-cover"
                        />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="grid size-full place-items-center font-display text-[6rem] font-semibold text-[var(--st-forest)]"
                        >
                            {talent.name.charAt(0)}
                        </span>
                    )}
                </div>
            </motion.div>
        </header>
    );
}
