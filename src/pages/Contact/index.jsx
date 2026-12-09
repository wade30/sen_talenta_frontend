import Hero from './Hero';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import Offices from './Offices';
import SocialLinks from './SocialLinks';
import Map from './Map';
import FAQ from './FAQ';

export default function Contact() {
    // Données de démonstration pour le contact et les bureaux TALENTA
    const contactData = {
        info: {
            email: "contact@talenta.africa",
            phone: "+221 33 800 00 00",
            supportEmail: "support@talenta.africa",
            hours: "Lun - Ven : 08h30 - 18h30 (GMT)"
        },
        offices: [
            {
                id: 'dakar',
                city: 'Dakar',
                country: 'Sénégal',
                address: 'Immeuble TALENTA Hub, Avenue Cheikh Anta Diop, Fann',
                phone: '+221 33 800 00 01',
                tag: 'Siège Social'
            },
            {
                id: 'abidjan',
                city: 'Abidjan',
                country: 'Côte d\'Ivoire',
                address: 'Cocody Ambassades, Rue des Lilas',
                phone: '+225 07 00 00 02',
                tag: 'Bureau Régional'
            }
        ],
        faqs: [
            {
                q: "Comment rejoindre l'écosystème TALENTA en tant que partenaire ?",
                a: "Vous pouvez nous contacter directement via le formulaire de contact en sélectionnant le sujet 'Partenariat & Alliances', ou remplir le formulaire dédié sur la page Partenaires."
            },
            {
                q: "Quels sont les délais moyens de réponse de l'équipe de support ?",
                a: "Notre équipe s'engage à traiter toutes les demandes sous 24 à 48 heures ouvrées."
            },
            {
                q: "Puis-je prendre rendez-vous physiquement dans vos bureaux ?",
                a: "Oui, les visites se font sur rendez-vous préalable confirmé par e-mail ou via notre secrétariat."
            }
        ]
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-16 pb-20">
            {/* 1. Hero / En-tête */}
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                {/* 2. Grille Formulaire + Infos Directes */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <ContactForm />
                    </div>
                    <div className="space-y-8">
                        <ContactInfo info={contactData.info} />
                        <SocialLinks />
                    </div>
                </div>

                {/* 3. Nos Bureaux & Emplacements */}
                <Offices list={contactData.offices} />

                {/* 4. Carte / Localisation */}
                <Map />

                {/* 5. FAQ Contact */}
                <FAQ items={contactData.faqs} />
            </div>
        </div>
    );
}