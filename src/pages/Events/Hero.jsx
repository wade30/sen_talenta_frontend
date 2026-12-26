import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

/**
 * Chapô de l'agenda. `PageHeader` porte le h1, le fil d'Ariane et les
 * compteurs de la saison.
 */
export default function Hero() {
    return (
        <PageHeader
            titre="Agenda des événements"
            texte="Retrouvez les rencontres professionnelles, les ateliers et les événements en ligne pour les métiers de la création."
            fil={[{ label: 'Événements' }]}
            image="/img/photos/img4.jpeg"
            imageAlt="Des musiciens jouent ensemble à Dakar."
            actions={
                <>
                    <Link to="/events/dakar-music-forum-2026" className="st-btn st-btn--forest">
                        Réserver ma place
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link to="/contact" className="st-btn st-btn--outline">
                        Proposer un événement
                    </Link>
                </>
            }
        />
    );
}
