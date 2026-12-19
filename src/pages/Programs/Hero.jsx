import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero() {
    return (
        <PageHeader
            titre="Programmes d’accompagnement"
            texte="Découvrez les programmes pour structurer un projet culturel, travailler avec un mentor et préparer une demande de financement."
            fil={[{ label: 'Programmes' }]}
            image="/img/editorial/couture-medina.webp"
            imageAlt="Machines à coudre et tissus dans un atelier de la Médina à Dakar"
            actions={
                <>
                    <Link to="/contact" className="st-btn st-btn--forest">
                        Écrire à l’équipe
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link to="/programs/incubation-musique-2026" className="st-btn st-btn--outline">
                        Voir le programme Musique
                    </Link>
                </>
            }
        />
    );
}
