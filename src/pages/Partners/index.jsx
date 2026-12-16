import Hero from './Hero';
import StrategicPartners from './StrategicPartners';
import InstitutionalPartners from './InstitutionalPartners';
import FinancialPartners from './FinancialPartners';
import TechnicalPartners from './TechnicalPartners';
import BecomePartner from './BecomePartner';
import ContactPartner from './ContactPartner';

export default function Partners() {
    // Données de démonstration pour les partenaires TALENTA
    const partnersData = {
        strategic: [
            {
                id: 1,
                name: 'Naatangue Media Group',
                role: 'Coproduction & Distribution',
                description:
                    'Accompagnement de l’incubation et diffusion des œuvres cinématographiques.',
            },
            {
                id: 2,
                name: 'AfroTech Hub',
                role: 'Innovation EdTech & Incubateur',
                description:
                    'Support technique et mentorat des startups de l’industrie créative.',
            },
        ],
        institutional: [
            {
                id: 1,
                name: 'Ministère de la Culture & du Patrimoine',
                location: 'Sénégal',
                type: 'Soutien Institutionnel',
            },
            {
                id: 2,
                name: 'Fondation pour les Industries Créatives',
                location: 'Afrique de l’Ouest',
                type: 'Mécénat Culturel',
            },
        ],
        financial: [
            {
                id: 1,
                name: 'West Africa Culture Fund',
                category: 'Subventions & Fonds d’Amorçage',
                reach: 'Régional',
            },
            {
                id: 2,
                name: 'Impact Capital Africa',
                category: 'Investissement à Impact',
                reach: 'International',
            },
        ],
        technical: [
            {
                id: 1,
                name: 'LegalTech ICC',
                service: 'Conseil en Propriété Intellectuelle & Droit d’Auteur',
            },
            {
                id: 2,
                name: 'CloudStudio Network',
                service: 'Infrastructures d’Hébergement & Streaming Audio/Vidéo',
            },
        ],
    };

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            {/* 1. Chapô */}
            <Hero />

            <div className="st-shell mt-10 space-y-14 sm:mt-12 sm:space-y-16">
                {/* 2. Partenaires stratégiques */}
                <StrategicPartners list={partnersData.strategic} />

                {/* 3. Partenaires institutionnels */}
                <InstitutionalPartners list={partnersData.institutional} />

                {/* 4. Partenaires financiers */}
                <FinancialPartners list={partnersData.financial} />

                {/* 5. Partenaires techniques */}
                <TechnicalPartners list={partnersData.technical} />

                {/* 6. Devenir partenaire */}
                <BecomePartner />

                {/* 7. Formulaire d’alliance */}
                <ContactPartner />
            </div>
        </div>
    );
}
