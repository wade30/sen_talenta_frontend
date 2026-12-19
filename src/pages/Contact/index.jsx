import Hero from './Hero';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import Offices from './Offices';
import SocialLinks from './SocialLinks';
import Map from './Map';
import FAQ from './FAQ';
import { BRAND } from '../../config/brand.js';

export default function Contact() {
    // Données de démonstration pour le contact et les bureaux TALENTA
    const contactData = {
        info: {
            email: BRAND.contact.email,
            phone: '+221 33 800 00 00',
            supportEmail: 'support@talenta.africa',
            hours: 'Lun - Ven : 08h30 - 18h30 (GMT)',
        },
        offices: [
            {
                id: 'dakar',
                city: 'Dakar',
                country: 'Sénégal',
                address: 'Immeuble TALENTA Hub, Avenue Cheikh Anta Diop, Fann',
                phone: '+221 33 800 00 01',
                tag: 'Siège Social',
            },
            {
                id: 'abidjan',
                city: 'Abidjan',
                country: 'Côte d\'Ivoire',
                address: 'Cocody Ambassades, Rue des Lilas',
                phone: '+225 07 00 00 02',
                tag: 'Bureau Régional',
            },
        ],
        faqs: [
            {
                q: "Comment rejoindre l'écosystème TALENTA en tant que partenaire ?",
                a: "Vous pouvez nous contacter directement via le formulaire de contact en sélectionnant le sujet 'Partenariat & Alliances', ou remplir le formulaire dédié sur la page Partenaires.",
            },
            {
                q: "Quels sont les délais moyens de réponse de l'équipe de support ?",
                a: "Notre équipe s'engage à traiter toutes les demandes sous 24 à 48 heures ouvrées.",
            },
            {
                q: "Puis-je prendre rendez-vous physiquement dans vos bureaux ?",
                a: "Oui, les visites se font sur rendez-vous préalable confirmé par e-mail ou via notre secrétariat.",
            },
        ],
    };

    return (
        <div className="st-page talenta-contact min-h-screen pb-16 sm:pb-20">
            <Hero />

            <div className="st-shell talenta-contact__content">
                <div className="talenta-contact__columns">
                    <ContactForm />
                    <div className="talenta-contact__details">
                        <ContactInfo info={contactData.info} />
                        <SocialLinks />
                    </div>
                </div>

                <Offices list={contactData.offices} />
                <Map />
                <FAQ items={contactData.faqs} />
            </div>
        </div>
    );
}
