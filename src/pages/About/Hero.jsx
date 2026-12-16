import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero() {
    return (
        <PageHeader
            className="talenta-about-hero"
            tone="forest"
            titre="À propos de SEN TALENTA"
            texte="Nous aidons les créateurs d’Afrique et de la diaspora à se former, à structurer leurs projets et à accéder à des opportunités de financement."
            fil={[{ label: 'À propos' }]}
            image="/img/photos/img8.jpeg"
            imageAlt="Des percussionnistes jouent ensemble à Dakar."
            actions={
                <>
                    <Link to="/auth/register" className="st-btn st-btn--sun">
                        Rejoindre la communauté
                        <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <a href="#notre-mission" className="st-btn st-btn--onforest">
                        Découvrir notre démarche
                        <ArrowDown size={16} aria-hidden="true" />
                    </a>
                </>
            }
        />
    );
}
