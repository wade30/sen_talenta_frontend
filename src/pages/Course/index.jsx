import { useParams } from 'react-router-dom';

import Hero from './Hero';
import Overview from './Overview';
import Lessons from './Lessons';
import Instructor from './Instructor';
import Resources from './Resources';
import Reviews from './Reviews';
import FAQ from './FAQ';
import Enroll from './Enroll';

const SOMMAIRE = [
 { id: 'apercu', num: '01', label: 'Aperçu' },
 { id: 'programme', num: '02', label: 'Programme' },
 { id: 'formateur', num: '03', label: 'Formateur' },
 { id: 'ressources', num: '04', label: 'Ressources' },
 { id: 'avis', num: '05', label: 'Avis' },
];

export default function CourseDetail() {
 const { id } = useParams();

 // Données fictives d'une formation EdTech TALENTA
 const courseData = {
 id: id || 'droit-auteur-musique-digital',
 title: "Droit d'Auteur & Monétisation dans le Streaming",
 category: 'Musique & Audio',
 level: 'Débutant à Intermédiaire',
 duration: '12 Heures',
 lessonsCount: 8,
 price: 'Gratuit',
 rating: 4.8,
 reviewsCount: 34,
 overview:
 "Cette formation vous donne les clés juridiques et financières pour protéger vos œuvres musicales et maximiser vos redevances sur les plateformes de streaming et de distribution numérique.",
 lessons: [
 { id: 1, title: "Introduction aux Droits d'Auteur et Droits Voisins", duration: '45 min', freePreview: true },
 { id: 2, title: 'Comprendre les Sociétés de Gestion Collective (SODAV, SACEM...)', duration: '1h 10min', freePreview: true },
 { id: 3, title: "Analyse d'un Contrat de Distribution et d'Édition", duration: '1h 30min', freePreview: false },
 { id: 4, title: 'Calcul et Monétisation des Redevances de Streaming', duration: '2h 00min', freePreview: false },
 ],
 instructor: {
 name: 'Awa Ndoye',
 role: 'Juriste Spécialisée en Droit de la Musique & IP',
 bio: "Plus de 10 ans d'expérience dans le conseil aux labels, artistes indépendants et maisons d'édition en Afrique de l'Ouest.",
 avatar: '/instructors/awa.jpg',
 },
 resources: [
 { name: "Modèle de contrat d'édition musicale.pdf", type: 'PDF', size: '1.8 MB' },
 { name: 'Guide des sociétés de gestion collective.pdf', type: 'PDF', size: '3.2 MB' },
 ],
 reviews: [
 { id: 1, user: 'Kharim D.', rating: 5, comment: 'Formation essentielle pour tout artiste souhaitant vivre de son art.' },
 { id: 2, user: 'Fatou S.', rating: 4, comment: "Explications très claires sur les contrats d'édition." },
 ],
 faqs: [
 { q: 'Obtiendrai-je un certificat à la fin ?', a: 'Oui, un certificat de réussite TALENTA EdTech est délivré après validation des quiz.' },
 { q: 'Les cours sont-ils accessibles à vie ?', a: 'Oui, vous conservez l’accès illimité aux contenus et ressources.' },
 ],
 };

 return (
 <div className="st-page pb-20">
 {/* 1. Chapô, image en arche et chiffres clés */}
 <Hero course={courseData} />

 <div className="st-shell">
 {/* 2. Sommaire ancré */}
 <nav
 aria-label="Sommaire de la formation"
 className="st-panel mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4"
 >
 <span className="st-kicker text-[var(--st-muted)]">Sommaire</span>

 {SOMMAIRE.map((item) => (
 <a
 key={item.id}
 href={`#${item.id}`}
 className="inline-flex items-baseline gap-2 text-[13px] font-semibold text-[var(--st-ink)] transition-colors hover:text-[var(--st-terra)]"
 >
 <span className="st-num text-[var(--st-terra)]">{item.num}</span>
 {item.label}
 </a>
 ))}
 </nav>

 <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
 {/* 3. Colonne de contenu */}
 <div className="min-w-0 space-y-12">
 <Overview text={courseData.overview} />
 <Lessons list={courseData.lessons} count={courseData.lessonsCount} />
 <Instructor data={courseData.instructor} />
 <Resources docs={courseData.resources} />
 <Reviews reviews={courseData.reviews} rating={courseData.rating} count={courseData.reviewsCount} />
 </div>

 {/* 4. Encart d'inscription collant */}
 <aside className="lg:sticky lg:top-24 lg:self-start">
 <Enroll course={courseData} />
 </aside>
 </div>

 {/* 5. Questions fréquentes */}
 <div className="mt-14">
 <FAQ items={courseData.faqs} />
 </div>
 </div>
 </div>
 );
}
