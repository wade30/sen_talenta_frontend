import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero() {
    return (
        <PageHeader
            titre="La communauté TALENTA"
            texte="Rencontrez des créateurs, des producteurs, des mentors et des structures qui travaillent dans les industries culturelles et créatives."
            fil={[{ label: 'Communauté' }]}
            image="/img/photos/portfolio-2.jpg"
            imageAlt="Créateurs réunis lors d’une rencontre TALENTA"
            actions={
                <>
                    <Link to="/register" className="st-btn st-btn--forest">
                        Rejoindre la communauté
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <a href="#annuaire" className="st-btn st-btn--outline">
                        Parcourir l’annuaire
                    </a>
                </>
            }
        />
    );
}
