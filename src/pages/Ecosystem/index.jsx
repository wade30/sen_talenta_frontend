import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';

import Button from '../../components/ui/Button.jsx';
import PageHeader from '../../components/v3/PageHeader.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';
import { BRAND, PARCOURS } from '../../config/brand.js';
import { fcfa } from '../../lib/format.js';

const ACTEURS = [
    {
        nom: 'Porteurs de projets',
        role: 'Présentent leur projet, suivent leurs levées de fonds et rendent compte de l’avancement.',
    },
    {
        nom: 'Contributeurs et diaspora',
        role: 'Soutiennent les projets, reçoivent un reçu et suivent la création de valeur.',
    },
    {
        nom: 'Investisseurs',
        role: 'Accèdent aux projets structurés après vérification d’identité.',
    },
    {
        nom: 'Coachs et mentors',
        role: 'Accompagnent la structuration : budget, équipe, jalons, documents administratifs.',
    },
    {
        nom: 'Équipe NAATANGUE IN',
        role: 'Valide les dossiers, libère les fonds par jalons, protège les intérêts de chacun.',
    },
];

const CHANTIERS = [
    [
        'Modèle d’investissement',
        'Définir les formes de soutien et les conditions de retour de valeur.',
    ],
    [
        'Cadre juridique',
        'Identifier la réglementation applicable et les partenaires financiers réglementés.',
    ],
    ['Éducation', 'Former les porteurs de projets et les futurs investisseurs.'],
    ['Traçabilité', 'Sécuriser les fonds et suivre leur usage de bout en bout.'],
];

export default function Ecosystem() {
    const reduce = useReducedMotion();

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <PageHeader
                titre="Les étapes d’un projet sur TALENTA"
                texte="Découvrez comment préparer un dossier, le soumettre à la plateforme et mobiliser des contributeurs."
                fil={[{ label: 'Écosystème' }]}
                meta={`Financement initial · ${fcfa(BRAND.financeur.montant)}`}
                image="/img/photos/banniere-projets.jpg"
                imageAlt="Un artisan du Village des Arts de Dakar au travail."
                actions={
                    <>
                        <Link to="/auth/register?role=creative" className="st-btn st-btn--forest">
                            Présenter mon projet
                            <HiOutlineArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link to="/trust" className="st-btn st-btn--outline">
                            Protection des fonds
                        </Link>
                    </>
                }
            />

            {/* 1. Les quatre étapes */}
            <section
                aria-labelledby="etapes"
                className="st-shell mt-10 sm:mt-12"
            >
                <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
                    <h2 id="etapes" className="st-kicker text-[var(--st-terra)]">
                        Quatre étapes, dans cet ordre
                    </h2>
                    <span className="st-kicker text-[var(--st-muted)]">
                        Parcours porteur de projet
                    </span>
                </div>

                <motion.ol
                    {...(reduce ? {} : revealGroup(0, 0.07))}
                    className="mt-4"
                >
                    {PARCOURS.map((e, i) => (
                        <motion.li
                            key={e.id}
                            variants={riseSoft}
                            className="grid gap-3 border-b border-[var(--st-line)] py-6 sm:grid-cols-[5rem_15rem_1fr] sm:gap-8"
                        >
                            <span
                                aria-hidden="true"
                                className="font-display text-[2rem] font-bold leading-none tracking-[-0.04em] text-[var(--st-terra)]"
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="font-display text-[1.35rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--st-ink)]">
                                {e.titre}
                            </h3>
                            <p className="max-w-[54ch] text-[14px] leading-relaxed text-[var(--st-muted)]">
                                {e.texte}
                            </p>
                        </motion.li>
                    ))}
                </motion.ol>
            </section>

            {/* 2. Qui fait quoi */}
            <section aria-labelledby="acteurs" className="mt-14 bg-[var(--st-clay)] py-12 sm:mt-16">
                <div className="st-shell">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="st-kicker text-[var(--st-terra)]">Rôles</p>
                            <h2
                                id="acteurs"
                                className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1] tracking-[-0.03em] text-[var(--st-ink)]"
                            >
                                Qui fait{' '}
                                <span className="italic text-[var(--st-terra)]">quoi</span>.
                            </h2>
                        </div>
                        <span className="st-num text-[var(--st-muted)]">
                            {String(ACTEURS.length).padStart(2, '0')} acteurs
                        </span>
                    </div>

                    <dl className="mt-8 grid gap-4 md:grid-cols-2">
                        {ACTEURS.map((a, i) => (
                            <div
                                key={a.nom}
                                className="rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5"
                            >
                                <dt className="flex items-baseline gap-3 text-[14px] font-semibold text-[var(--st-ink)]">
                                    <span className="st-num shrink-0 text-[var(--st-muted)]">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    {a.nom}
                                </dt>
                                <dd className="mt-2 pl-8 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    {a.role}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* 3. Construction progressive */}
            <section aria-labelledby="mvp" className="st-shell mt-14 sm:mt-16">
                <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <p className="st-kicker text-[var(--st-terra)]">Construction progressive</p>
                        <h2
                            id="mvp"
                            className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1] tracking-[-0.03em] text-[var(--st-ink)]"
                        >
                            Une plateforme construite{' '}
                            <span className="italic text-[var(--st-terra)]">pas à pas</span>.
                        </h2>

                        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[var(--st-muted)]">
                            Nous commençons par l’essentiel : profils, projets, mentorat et
                            Academy. Le financement participatif ouvre une fois le cadre
                            réglementaire validé. Le projet bénéficie d’un financement initial
                            de <strong className="text-[var(--st-ink)]">{fcfa(BRAND.financeur.montant)}</strong>{' '}
                            du {BRAND.financeur.nom}.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Button to="/auth/register?role=creative">Présenter mon projet</Button>
                            <Button to="/trust" variante="contour">
                                Comment les fonds sont protégés
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="st-kicker text-[var(--st-muted)]">
                            Chantiers en cours avant l’ouverture de la collecte
                        </p>

                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {CHANTIERS.map(([t, d], i) => (
                                <li
                                    key={t}
                                    className="rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5"
                                >
                                    <span className="st-num text-[var(--st-muted)]">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <p className="mt-2 text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
                                        {t}
                                    </p>
                                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                        {d}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="mt-10 border-t border-[var(--st-line)] pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                    Portée par {BRAND.porteurs.join(' et ')}.{' '}
                    <Link
                        to="/partners"
                        className="text-[var(--st-terra)] underline decoration-1 underline-offset-4"
                    >
                        Voir les partenaires
                    </Link>
                </p>
            </section>
        </div>
    );
}
