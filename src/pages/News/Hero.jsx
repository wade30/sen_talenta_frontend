import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

/**
 * Chapô de la rédaction. Le h1 et le fil d'Ariane passent par `PageHeader`
 * pour rester alignés sur le reste du site.
 */
export default function Hero() {
    return (
        <PageHeader
            titre="Actualités et ressources"
            texte="Lisez les articles et guides sur les métiers de la création, l’entrepreneuriat culturel et le financement de projets."
            fil={[{ label: 'Actualités' }]}
            image="/img/photos/portfolio-3.jpg"
            imageAlt="Atelier de création dans les industries culturelles"
            actions={
                <>
                    <Link to="/news/streaming-afrique-droits-auteur-2026" className="st-btn st-btn--forest">
                        Lire le dossier du moment
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link to="/search" className="st-btn st-btn--outline">
                        Explorer les archives
                    </Link>
                </>
            }
        />
    );
}
