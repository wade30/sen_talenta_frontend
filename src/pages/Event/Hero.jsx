import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

/**
 * Chapô d'un événement : rubrique, titre, résumé et repères pratiques.
 * Le bouton d'inscription pointe vers le panneau latéral.
 */
function Hero({ event }) {
    return (
        <PageHeader
            titre={event.title}
            texte={undefined}
            fil={[
                { label: 'Événements', to: '/events' },
                { label: 'Édition 2026' },
            ]}
            meta={[event.category, event.type, event.format].filter(Boolean).join(' / ')}
            image="/img/photos/banniere-accompagnement.jpg"
            imageAlt="Rencontre professionnelle au Musée des Civilisations Noires"
            stats={[
                { valeur: '15', label: 'Août 2026' },
                { valeur: '09 h', label: 'Ouverture' },
                { valeur: 'Dakar', label: 'Ville' },
                { valeur: 'Gratuit', label: 'Sur inscription' },
            ]}
            actions={
                <a href="#inscription" className="st-btn st-btn--forest">
                    Réserver mon pass
                    <HiOutlineArrowRight size={16} aria-hidden="true" />
                </a>
            }
        />
    );
}

export default Hero;
