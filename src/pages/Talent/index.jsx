import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi';

import Hero from './Hero';
import Biography from './Biography';
import Skills from './Skills';
import Portfolio from './Portfolio';
import Projects from './Projects';
import Campaigns from './Campaigns';
import Gallery from './Gallery';
import Awards from './Awards';
import Contact from './Contact';
import { revealGroup } from '../../components/v3/motion.js';

const TALENTS = [
    {
        id: 't1',
        name: 'Malick Fall',
        role: 'Directeur Artistique & Designer',
        location: 'Dakar, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a2.jpg',
        bio: 'Spécialisé en design d’identité et en branding culturel, je fusionne les codes visuels contemporains avec les motifs traditionnels d’Afrique de l’Ouest pour aider les marques à raconter leur histoire avec force et élégance.',
        skills: ['Branding', 'Direction artistique', 'UI/UX', 'Storytelling visuel', 'Design de marque'],
    },
    {
        id: 't2',
        name: 'Selma Camara',
        role: 'Réalisatrice & Scénariste',
        location: 'Saint-Louis, Sénégal',
        availability: 'En projet',
        avatar: '/img/avatars/a1.jpg',
        bio: 'Réalisatrice de documentaires et de courts métrages, Selma conçoit des récits sensibles et immersifs qui captent les réalités sociales et culturelles africaines avec une grande précision visuelle.',
        skills: ['Réalisation', 'Scénario', 'Montage', 'Documentaire', 'Direction de tournage'],
    },
    {
        id: 't3',
        name: 'Khadim Ndiaye',
        role: 'Producteur de Musique',
        location: 'Thiès, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a4.jpg',
        bio: 'Producteur de musique culturelle et électronique, Khadim développe des univers sonores hybrides qui allient patrimoine africain, innovation numérique et performances live.',
        skills: ['Production musicale', 'Mixage', 'Mastering', 'Sound design', 'Arrangement'],
    },
    {
        id: 't4',
        name: 'Aïda Bâ',
        role: 'Styliste & Modéliste 3D',
        location: 'Ziguinchor, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a3.jpg',
        bio: 'Aïda crée des collections contemporaines inspirées des matières locales et des silhouettes modernes, avec une approche maîtrisée du design 3D et de l’accessibilité industrielle.',
        skills: ['Stylisme', 'Modélisation 3D', 'Textile', 'Prototype', 'Design de produit'],
    },
];

export default function TalentDetail() {
    const { id } = useParams();
    const reduce = useReducedMotion();
    const talent = TALENTS.find((item) => item.id === id) ?? null;

    if (!talent) {
        return (
            <div className="st-page min-h-dvh pb-24">
                <div className="st-shell pt-16 sm:pt-24">
                    <div className="max-w-xl">
                        <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                            <span
                                aria-hidden="true"
                                className="size-1.5 rotate-45 bg-[var(--st-terra)]"
                            />
                            Profil introuvable
                        </p>

                        <h1 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.4rem)] font-semibold leading-[0.97] tracking-[-0.035em] text-[var(--st-ink)]">
                            Ce talent n’est plus{' '}
                            <span className="italic text-[var(--st-terra)]">répertorié</span>.
                        </h1>

                        <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-[var(--st-muted)]">
                            Ce profil n’existe pas ou l’identifiant renseigné est incorrect.
                            Parcourez l’annuaire pour retrouver les créateurs et leurs
                            spécialités.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link to="/talents" className="st-btn st-btn--forest">
                                Voir l’annuaire
                                <HiOutlineArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link to="/" className="st-btn st-btn--outline">
                                Retour à l’accueil
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="st-page pb-24">
            <div className="st-shell">
                <nav
                    aria-label="Fil d’Ariane"
                    className="flex flex-wrap items-center gap-2 border-b border-[var(--st-line)] pb-4 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]"
                >
                    <Link to="/" className="transition-colors hover:text-[var(--st-terra)]">
                        Accueil
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <Link to="/talents" className="transition-colors hover:text-[var(--st-terra)]">
                        Talents
                    </Link>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <span aria-current="page" className="text-[var(--st-ink)]">
                        {talent.name}
                    </span>
                </nav>

                <Hero talent={talent} />

                <motion.div
                    {...(reduce ? {} : revealGroup(0.05, 0.06))}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10"
                >
                    <div className="min-w-0 space-y-6 lg:col-span-7 xl:col-span-8">
                        <Biography bio={talent.bio} />
                        <Skills skills={talent.skills} />
                        <Portfolio />
                        <Projects />
                        <Campaigns />
                        <Gallery />
                        <Awards />
                    </div>

                    <div className="min-w-0 lg:col-span-5 xl:col-span-4">
                        <div className="lg:sticky lg:top-24">
                            <Contact talent={talent} />
                        </div>
                    </div>
                </motion.div>

                <div className="mt-12 border-t border-[var(--st-line)] pt-6">
                    <Link
                        to="/talents"
                        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                    >
                        <HiOutlineArrowLeft size={14} aria-hidden="true" />
                        Retour à l’annuaire
                    </Link>
                </div>
            </div>
        </div>
    );
}
