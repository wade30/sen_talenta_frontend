import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

export default function Hero({ opportunity }) {
    return (
        <PageHeader
            titre="Fonds d’aide à la création audiovisuelle"
            texte="Soutien à l’écriture, au développement et à la post-production de documentaires et de courts-métrages portés par de jeunes créateurs africains."
            fil={[
                { label: 'Opportunités', to: '/opportunities' },
                { label: 'Édition 2026' },
            ]}
            meta={[opportunity.category, opportunity.type, opportunity.location].filter(Boolean).join(' / ')}
            image="/img/photos/opp-appel.jpg"
            imageAlt="Appel à projets audiovisuels ouvert aux créateurs africains"
            stats={[
                { valeur: '15 M', label: 'FCFA' },
                { valeur: '30', label: 'Sept. 2026' },
                { valeur: '6', label: 'Mois de mentorat' },
                { valeur: opportunity.status, label: 'Statut' },
            ]}
            actions={
                <a href="#candidature" className="st-btn st-btn--terra">
                    Déposer un dossier
                    <HiOutlineArrowRight size={16} aria-hidden="true" />
                </a>
            }
        />
    );
}
