import Hero from './Hero';
import Members from './Members';
import Organizations from './Organizations';
import Mentors from './Mentors';
import Partners from './Partners';
import SuccessStories from './SuccessStories';
import JoinCommunity from './JoinCommunity';

export default function Community() {
    // Données de démonstration pour la communauté
    const communityData = {
        stats: {
            membersCount: '2,500+',
            projectsCount: '450+',
            mentorsCount: '60+',
            fundingRaised: '150M FCFA',
        },
        members: [
            {
                id: 1,
                name: 'Samba Diallo',
                role: 'Réalisateur & Producteur',
                location: 'Dakar, Sénégal',
                category: 'Cinéma',
                avatar: 'S',
            },
            {
                id: 2,
                name: 'Awa Ndiaye',
                role: 'Artiste Design & VR',
                location: 'Abidjan, Côte d’Ivoire',
                category: 'Arts Numériques',
                avatar: 'A',
            },
            {
                id: 3,
                name: 'Kharim Fall',
                role: 'Ingénieur du Son & Beatmaker',
                location: 'Dakar, Sénégal',
                category: 'Musique',
                avatar: 'K',
            },
        ],
        organizations: [
            {
                id: 1,
                name: 'Naatangue Media Group',
                type: 'Maison de Production',
                location: 'Dakar',
                projects: 12,
            },
            {
                id: 2,
                name: 'AfroTech Hub',
                type: 'Incubateur Culturel',
                location: 'Abidjan',
                projects: 8,
            },
        ],
        mentors: [
            {
                id: 1,
                name: 'Mamadou Diop',
                specialty: 'Droit d’auteur & Propriété Intellectuelle',
                experience: '15 ans d’expérience',
                avatar: 'M',
            },
            {
                id: 2,
                name: 'Fatou Sow',
                specialty: 'Levée de fonds & Monétisation EdTech',
                experience: '10 ans d’expérience',
                avatar: 'F',
            },
        ],
        partners: [
            'Fondation Culture',
            'EdTech Africa',
            'West Africa Arts',
            'Gouvernement & ICC',
        ],
        stories: [
            {
                id: 1,
                title: 'Du script à la sélection à Cannes',
                author: 'Samba Diallo',
                description:
                    'Comment l’accompagnement TALENTA a permis de structurer le financement du court-métrage « L’Ombre du Baobab ».',
            },
        ],
    };

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            {/* 1. Chapô & statistiques */}
            <Hero stats={communityData.stats} />

            <div className="st-shell mt-10 space-y-14 sm:mt-12 sm:space-y-16">
                {/* 2. Annuaire des membres */}
                <Members list={communityData.members} />

                {/* 3. Organisations & incubateurs */}
                <Organizations list={communityData.organizations} />

                {/* 4. Mentors & experts */}
                <Mentors list={communityData.mentors} />

                {/* 5. Histoires de réussite */}
                <SuccessStories stories={communityData.stories} />

                {/* 6. Partenaires du réseau */}
                <Partners list={communityData.partners} />

                {/* 7. Rejoindre */}
                <JoinCommunity />
            </div>
        </div>
    );
}
