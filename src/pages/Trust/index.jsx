import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineLockClosed, HiOutlineCreditCard, HiOutlineShieldCheck, HiOutlineDatabase } from 'react-icons/hi';

import Button from '../../components/ui/Button.jsx';
import PaymentLogos from '../../components/ui/PaymentLogos.jsx';
import PageHeader from '../../components/v3/PageHeader.jsx';
import { revealGroup, riseSoft } from '../../components/v3/motion.js';

const BLOCS = [
    {
        titre: 'Connexion',
        icone: HiOutlineLockClosed,
        points: [
            'Jeton d’accès valable 15 minutes, conservé en mémoire uniquement.',
            'Session prolongée par un cookie HttpOnly, Secure et SameSite=Strict : illisible par les scripts.',
            'Double vérification (code à 6 chiffres) pour les comptes administrateurs, les retraits et les opérations sensibles.',
            'Nombre de tentatives limité sur la connexion et le paiement.',
        ],
    },
    {
        titre: 'Paiements',
        icone: HiOutlineCreditCard,
        points: [
            'Les informations de carte sont saisies chez le prestataire de paiement.',
            'Chaque confirmation de paiement est vérifiée par signature cryptographique avant d’être prise en compte.',
            'Chaque mouvement est tracé et donne lieu à un reçu.',
        ],
    },
    {
        titre: 'Fonds',
        icone: HiOutlineShieldCheck,
        points: [
            'Les montants collectés sont libérés par jalons, après contrôle de l’avancement.',
            'Les porteurs de projets et les investisseurs passent par une vérification d’identité (KYC).',
            'Un cadre juridique et des partenaires financiers réglementés sont en cours de définition avant l’ouverture de la collecte réelle.',
        ],
    },
    {
        titre: 'Données personnelles',
        icone: HiOutlineDatabase,
        points: [
            'Collecte limitée à ce qui est nécessaire, dans le respect de la protection des données (CDP / RGPD).',
            'Journaux structurés conservés pour les audits de conformité.',
        ],
    },
];

export default function Trust() {
    const reduce = useReducedMotion();

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <PageHeader
                titre="Sécurité et transparence"
                texte="Consultez nos engagements concernant les contributions, les comptes et les données personnelles."
                fil={[{ label: 'Confiance' }]}
            />

            <div className="st-shell mt-10 max-w-4xl sm:mt-12">
                <motion.div
                    {...(reduce ? {} : revealGroup(0, 0.08))}
                    className="space-y-0"
                >
                    {BLOCS.map((bloc) => {
                        const Icone = bloc.icone;

                        return (
                            <motion.section
                                key={bloc.titre}
                                variants={riseSoft}
                                aria-labelledby={`t-${bloc.titre}`}
                                className="grid gap-4 border-t border-[var(--st-line)] py-7 last:border-b md:grid-cols-[15rem_1fr] md:gap-10"
                            >
                                <div>
                                    <h2
                                        id={`t-${bloc.titre}`}
                                        className="mt-2 flex items-center gap-2.5 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]"
                                    >
                                        <Icone
                                            size={18}
                                            aria-hidden="true"
                                            className="shrink-0 text-[var(--st-terra)]"
                                        />
                                        {bloc.titre}
                                    </h2>
                                </div>

                                <div>
                                    <ul className="space-y-3">
                                        {bloc.points.map((p) => (
                                            <li key={p} className="text-base leading-relaxed text-[var(--st-muted)]">{p}</li>
                                        ))}
                                    </ul>
                                    {bloc.titre === 'Paiements' && <PaymentLogos className="mt-5" />}
                                </div>
                            </motion.section>
                        );
                    })}
                </motion.div>

                <div className="mt-10 flex flex-wrap gap-3">
                    <Button to="/faq" variante="contour">
                        Questions fréquentes
                    </Button>
                    <Button to="/contact">Poser une question</Button>
                </div>
            </div>
        </div>
    );
}
