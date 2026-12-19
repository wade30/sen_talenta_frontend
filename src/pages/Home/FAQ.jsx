import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { FEATURES, MODE_PILOTE_MESSAGE } from '@/config/features.js';
import Accordion from '../FAQ/Accordion.jsx';

const QUESTIONS = [
    {
        id: 'plateforme',
        question: 'Qu’est-ce que SEN TALENTA ?',
        answer: 'Une plateforme d’accompagnement des projets culturels et créatifs, de la structuration du dossier jusqu’au financement et au développement.',
    },
    {
        id: 'financement',
        question: 'Comment fonctionne le financement participatif ?',
        answer: `La communauté et la diaspora contribuent à des projets validés. Les fonds sont tracés et libérés par étapes.${FEATURES.collecteReelle ? '' : ` ${MODE_PILOTE_MESSAGE}`}`,
    },
    {
        id: 'campagne',
        question: 'Que faire avant de lancer une campagne ?',
        answer: 'Préparez votre budget, votre équipe et vos étapes avec un coach. L’équipe examine votre identité et votre dossier avant la publication de la campagne.',
    },
    {
        id: 'tarifs',
        question: 'Est-ce payant ?',
        answer: 'Le compte, la découverte des projets et le parcours de structuration sont gratuits. Les services de visibilité et d’accompagnement renforcé sont prévus sur devis.',
    },
    {
        id: 'paiement',
        question: 'Mes données bancaires sont-elles stockées ?',
        answer: 'Les informations de carte et les codes de paiement sont saisis chez le prestataire qui traite le paiement.',
    },
];

export default function FAQ() {
    return (
        <section className="talenta-home-faq" aria-labelledby="faq-titre">
            <div className="talenta-home-heading">
                <h2 id="faq-titre">Questions fréquentes</h2>
            </div>
            <Accordion items={QUESTIONS} />
            <Link to="/faq" className="link-arrow font-semibold">
                Voir toutes les questions <ArrowRight size={16} aria-hidden="true" />
            </Link>
        </section>
    );
}
