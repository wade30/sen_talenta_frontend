import { motion, useReducedMotion } from 'framer-motion';

import SectionIntro from '../../components/v3/SectionIntro.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const PHOTOS = [
    { src: '/img/photos/cours-entrepreneuriat.jpg', legende: 'Réunion de travail à Lagos' },
    { src: '/img/photos/cours-marketing.jpg', legende: 'Préparation d’un enregistrement' },
    { src: '/img/photos/cours-gestion.jpg', legende: 'Travail en groupe' },
];

/** Immersion : trois images d'ateliers, cadrées en arche. */
export default function Gallery() {
    const reduce = useReducedMotion();

    return (
        <section aria-labelledby="programme-immersion" className="space-y-8">
            <SectionIntro
                kicker="Immersion"
                titreId="programme-immersion"
                titre={
                    <>
                        Dans les{' '}
                        <span className="italic text-[var(--st-terra)]">ateliers</span>.
                    </>
                }
                texte="Les sessions se tiennent en petit groupe, avec un livrable par module."
                action={<span className="st-num text-[var(--st-muted)]">03</span>}
            />

            <motion.div
                {...(reduce ? {} : revealGroup(0, 0.09))}
                className="grid gap-4 sm:grid-cols-3"
            >
                {PHOTOS.map((p) => (
                    <motion.figure key={p.src} variants={riseSoft} className="group">
                        <div className="st-zoom aspect-[4/5] overflow-hidden rounded-t-[10rem] bg-[var(--st-clay)]">
                            <img
                                src={p.src}
                                alt={p.legende}
                                loading="lazy"
                                className="size-full object-cover"
                            />
                        </div>
                        <figcaption className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                            {p.legende}
                        </figcaption>
                    </motion.figure>
                ))}
            </motion.div>
        </section>
    );
}
