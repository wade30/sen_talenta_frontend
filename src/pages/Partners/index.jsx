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
                description: 'Accompagnement de l\'incubation et diffusion des œuvres cinématographiques.',
                logo: '/images/partners/naatangue.png'
            },
            {
                id: 2,
                name: 'AfroTech Hub',
                role: 'Innovation EdTech & Incubateur',
                description: 'Support technique et mentorat des startups de l\'industrie créative.',
                logo: '/images/partners/afrotech.png'
            }
        ],
        institutional: [
            { id: 1, name: 'Ministère de la Culture & du Patrimoine', location: 'Sénégal', type: 'Soutien Institutionnel' },
            { id: 2, name: 'Fondation pour les Industries Créatives', location: 'Afrique de l\'Ouest', type: 'Mécénat Culturel' }
        ],
        financial: [
            { id: 1, name: 'West Africa Culture Fund', category: 'Subventions & Fonds d\'Amorçage', reach: 'Régional' },
            { id: 2, name: 'Impact Capital Africa', category: 'Investissement à Impact', reach: 'International' }
        ],
        technical: [
            { id: 1, name: 'LegalTech ICC', service: 'Conseil en Propriété Intellectuelle & Droit d\'Auteur' },
            { id: 2, name: 'CloudStudio Network', service: 'Infrastructures d\'Hébergement & Streaming Audio/Vidéo' }
        ]
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen space-y-16 pb-20 font-sans antialiased transition-colors duration-300">
            {/* 1. Hero / En-tête */}
            <Hero />

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
                {/* 2. Partenaires Stratégiques */}
                <StrategicPartners list={partnersData.strategic} />

                {/* 3. Partenaires Institutionnels & Publics */}
                <InstitutionalPartners list={partnersData.institutional} />

                {/* 4. Partenaires Financiers & Fonds d'Investissement */}
                <FinancialPartners list={partnersData.financial} />

                {/* 5. Partenaires Techniques & Technologiques */}
                <TechnicalPartners list={partnersData.technical} />

                {/* 6. Section "Devenir Partenaire" */}
                <BecomePartner />

                {/* 7. Formulaire de Contact Partenariat */}
                <ContactPartner />
            </div>
        </div>
    );
}