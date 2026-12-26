import { ArrowDown, MapPin } from 'lucide-react';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero() {
    return (
        <PageHeader
            className="talenta-contact-hero"
            titre="Contactez-nous"
            texte="Écrivez à l’équipe pour une question sur votre projet, une formation ou un partenariat."
            image="/img/photos/cours-entrepreneuriat.jpg"
            fil={[{ label: 'Contact' }]}
            actions={
                <>
                    <a href="#coordonnees-contact" className="st-btn st-btn--forest">
                        Voir les coordonnées
                        <ArrowDown size={16} aria-hidden="true" />
                    </a>
                    <a href="#carte-contact" className="st-btn st-btn--outline">
                        Voir la carte
                        <MapPin size={16} aria-hidden="true" />
                    </a>
                </>
            }
        />
    );
}
