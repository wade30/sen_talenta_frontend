import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';

/**
 * Chapô d'un programme : secteur, statut, titre, résumé et repères pratiques.
 * L'action de candidature descend vers le formulaire en bas de page.
 */
export default function Hero({ program }) {
    return (
        <PageHeader
            titre={program.title}
            texte={program.subtitle}
            fil={[
                { label: 'Programmes', to: '/programs' },
                { label: 'Promotion 2026' },
            ]}
            meta={[program.category, program.status, program.location].filter(Boolean).join(' / ')}
            image="/img/photos/cours-musique.jpg"
            imageAlt="Session de travail en studio avec un groupe de musiciens"
            stats={[
                { valeur: program.duration, label: 'Durée' },
                { valeur: '15', label: 'Oct. 2026' },
                { valeur: '24', label: 'Places' },
                { valeur: 'Gratuit', label: 'Financé' },
            ]}
            actions={
                <>
                    <a href="#candidature" className="st-btn st-btn--forest">
                        Postuler au programme
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a href="#pedagogie" className="st-btn st-btn--outline">
                        Voir le programme
                    </a>
                </>
            }
        />
    );
}
