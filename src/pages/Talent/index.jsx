import { useParams } from 'react-router-dom';
import Hero from './Hero';
import Biography from './Biography';
import Skills from './Skills';
import Portfolio from './Portfolio';
import Projects from './Projects';
import Campaigns from './Campaigns';
import Gallery from './Gallery';
import Awards from './Awards';
import Contact from './Contact';

const TALENTS = [
    {
        id: 't1',
        name: 'Malick Fall',
        role: 'Directeur Artistique & Designer',
        location: 'Dakar, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a5.jpg',
        bio: 'Spécialisé en design d’identité et en branding culturel, je fusionne les codes visuels contemporains avec les motifs traditionnels d’Afrique de l’Ouest pour aider les marques à raconter leur histoire avec force et élégance.',
        skills: ['Branding', 'Direction artistique', 'UI/UX', 'Storytelling visuel', 'Design de marque'],
    },
    {
        id: 't2',
        name: 'Selma Camara',
        role: 'Réalisatrice & Scénariste',
        location: 'Saint-Louis, Sénégal',
        availability: 'En projet',
        avatar: '/img/avatars/a2.jpg',
        bio: 'Réalisatrice de documentaires et de courts métrages, Selma conçoit des récits sensibles et immersifs qui captent les réalités sociales et culturelles africaines avec une grande précision visuelle.',
        skills: ['Réalisation', 'Scénario', 'Montage', 'Documentaire', 'Direction de tournage'],
    },
    {
        id: 't3',
        name: 'Khadim Ndiaye',
        role: 'Producteur de Musique',
        location: 'Thiès, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a1.jpg',
        bio: 'Producteur de musique culturelle et électronique, Khadim développe des univers sonores hybrides qui allient patrimoine africain, innovation numérique et performances live.',
        skills: ['Production musicale', 'Mixage', 'Mastering', 'Sound design', 'Arrangement'],
    },
    {
        id: 't4',
        name: 'Aïda Bâ',
        role: 'Styliste & Modéliste 3D',
        location: 'Ziguinchor, Sénégal',
        availability: 'Disponible',
        avatar: '/img/avatars/a4.jpg',
        bio: 'Aïda crée des collections contemporaines inspirées des matières locales et des silhouettes modernes, avec une approche maîtrisée du design 3D et de l’accessibilité industrielle.',
        skills: ['Stylisme', 'Modélisation 3D', 'Textile', 'Prototype', 'Design de produit'],
    },
];

export default function TalentDetail() {
    const { id } = useParams();
    const talent = TALENTS.find((item) => item.id === id) ?? null;

    if (!talent) {
        return (
            <div className="min-h-screen bg-white px-4 py-24 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100">
                <h1 className="text-3xl font-extrabold">Talent introuvable</h1>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    Ce profil n’existe pas ou l’identifiant renseigné est incorrect.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
            <Hero talent={talent} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-8">
                        <Biography bio={talent.bio} />
                        <Skills skills={talent.skills} />
                        <Portfolio />
                        <Projects />
                        <Campaigns />
                        <Gallery />
                        <Awards />
                    </div>

                    <div className="lg:col-span-4">
                        <Contact talent={talent} />
                    </div>
                </div>
            </div>
        </div>
    );
}