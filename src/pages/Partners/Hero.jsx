import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero() {
    return (
        <PageHeader
            titre="Les partenaires de TALENTA"
            texte="Retrouvez les institutions, les fonds, les entreprises et les médias qui accompagnent les porteurs de projets."
            fil={[{ label: 'Partenaires' }]}
            image="/img/photos/banniere-accompagnement.jpg"
            imageAlt="Rencontre entre partenaires de l’écosystème créatif"
            actions={
                <>
                    <a href="#contact-partner" className="st-btn st-btn--forest">
                        Proposer une alliance
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a href="#devenir-partenaire" className="st-btn st-btn--outline">
                        Pourquoi nous rejoindre
                    </a>
                </>
            }
        />
    );
}
