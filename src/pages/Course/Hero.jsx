import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

/** Chapô de la fiche formation : image en arche, chiffres clés, deux actions. */
function Hero({ course }) {
 return (
 <PageHeader
 titre={course.title}
 texte={course.overview}
 fil={[{ label: 'Academy', to: '/training' }, { label: 'Formation' }]}
 meta={[course.category, course.level].filter(Boolean).join(' / ')}
 stats={[
 { valeur: course.rating, label: 'Note moyenne' },
 { valeur: course.reviewsCount, label: 'Avis' },
 { valeur: course.lessonsCount, label: 'Leçons' },
 { valeur: course.duration, label: 'Durée' },
 ]}
 actions={
 <>
 <a href="#inscription" className="st-btn st-btn--terra">
 S’inscrire maintenant
 <HiOutlineArrowRight size={16} aria-hidden="true" />
 </a>
 <Link to="/training" className="st-btn st-btn--cream">
 Tout le catalogue
 </Link>
 </>
 }
 image="/img/photos/cours-musique.jpg"
 imageAlt="Atelier de production musicale"
 />
 );
}

export default Hero;
