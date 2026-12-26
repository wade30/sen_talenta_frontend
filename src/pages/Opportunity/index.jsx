import { useParams } from 'react-router-dom';

import Hero from './Hero';
import Description from './Description';
import Eligibility from './Eligibility';
import Benefits from './Benefits';
import Deadline from './Deadline';
import Organizer from './Organizer';
import Documents from './Documents';
import FAQ from './FAQ';
import Apply from './Apply';

export default function OpportunityDetail() {
    const { id } = useParams();

    // Données simulées pour une opportunité spécifique
    const opportunityData = {
        id: id || 'bourse-creation-audiovisuelle-2026',
        title: 'Fonds d’Aide à la Création Audiovisuelle 2026',
        category: 'Cinéma & Audiovisuel',
        type: 'Bourse / Subvention',
        amount: '15 000 000 FCFA',
        deadline: '30 Septembre 2026',
        location: 'Afrique de l’Ouest',
        status: 'Ouvert',
        description:
            'Ce fonds vise à soutenir l’écriture, le développement et la post-production de projets documentaires et de courts-métrages fiction portés par de jeunes créateurs africains.',
        eligibility: [
            'Être un réalisateur ou producteur ressortissant de la sous-région.',
            'Avoir un projet en phase de développement ou de post-production.',
            'Fournir une note d’intention et un budget prévisionnel détaillé.',
        ],
        benefits: [
            'Dotation financière directe accordée au projet',
            'Mentorat d’un producteur exécutif pendant 6 mois',
            'Mise en relation avec le réseau de coproducteurs TALENTA',
        ],
        organizer: {
            name: 'Fondation Naatangue Culture',
            description:
                'Fondation dédiée au financement et à la promotion des industries culturelles et créatives.',
            website: 'https://example.org',
        },
        documents: [
            { name: 'Cahier des charges complet.pdf', size: '2.4 MB', url: '#' },
            { name: 'Trame_du_budget_previsionnel.xlsx', size: '1.1 MB', url: '#' },
        ],
        faqs: [
            {
                q: 'Puis-je candidater avec plusieurs projets ?',
                a: 'Chaque porteur de projet ne peut soumettre qu’un seul dossier par session d’appel à projets.',
            },
            {
                q: 'Quels sont les délais de sélection ?',
                a: 'Les résultats sont annoncés par email et sur la plateforme 3 semaines après la clôture des candidatures.',
            },
        ],
    };

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            {/* 1. Chapô */}
            <Hero opportunity={opportunityData} />

            <div className="st-shell mt-10 space-y-14 sm:mt-12 sm:space-y-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Colonne principale */}
                    <div className="space-y-12 lg:col-span-8">
                        <Description text={opportunityData.description} />
                        <Eligibility list={opportunityData.eligibility} />
                        <Benefits items={opportunityData.benefits} />
                        <Documents docs={opportunityData.documents} />
                    </div>

                    {/* Colonne latérale : dates + organisateur */}
                    <div className="h-fit space-y-4 lg:col-span-4 lg:sticky lg:top-24">
                        <Deadline
                            date={opportunityData.deadline}
                            amount={opportunityData.amount}
                        />
                        <Organizer data={opportunityData.organizer} />
                    </div>
                </div>

                {/* FAQ */}
                <FAQ items={opportunityData.faqs} />

                {/* Candidature */}
                <Apply opportunityId={opportunityData.id} />
            </div>
        </div>
    );
}
