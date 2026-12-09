import { useState } from 'react';
import SearchFAQ from './SearchFAQ.jsx';
import Categories from './Categories.jsx';
import Accordion from './Accordion.jsx';
import ContactSupport from './ContactSupport.jsx';

export default function FAQPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Base de données des questions / réponses TALENTA
    const faqData = [
        {
            id: 'general-1',
            category: 'general',
            question: "Qu'est-ce que TALENTA et à qui s'adresse la plateforme ?",
            answer: "TALENTA est la plateforme de référence dédiée aux créateurs, entrepreneurs et professionnels des Industries Culturelles et Créatives (ICC) en Afrique. Elle propose des formations, un réseau d'opportunités, des événements et des solutions de financement."
        },
        {
            id: 'general-2',
            category: 'general',
            question: "L'inscription sur TALENTA est-elle gratuite ?",
            answer: "Oui, la création d'un compte individuel et l'accès à l'annuaire de la communauté sont 100% gratuits. Certains cours certifiants ou événements exclusifs peuvent nécessiter une inscription spécifique."
        },
        {
            id: 'courses-1',
            category: 'courses',
            question: "Comment accéder aux formations et masterclasses ?",
            answer: "Une fois votre compte créé, rendez-vous dans la section 'Formations' ou 'Événements' pour réserver votre place. Les masterclasses en ligne sont accessibles directement via votre espace membre."
        },
        {
            id: 'courses-2',
            category: 'courses',
            question: "Obtient-on une attestation à la fin d'une masterclass ?",
            answer: "Oui, toutes nos formations délivrent un certificat numérique certifié par TALENTA et ses partenaires académiques une fois l'évaluation validée."
        },
        {
            id: 'funding-1',
            category: 'funding',
            question: "Comment soumettre un projet pour bénéficier d'une bourse ou d'un financement ?",
            answer: "Consultez régulièrement l'onglet 'Opportunités'. Chaque appel à projets dispose d'un formulaire de candidature guidé où vous pourrez déposer votre pitch deck et vos éléments budgétaires."
        },
        {
            id: 'partnerships-1',
            category: 'partnerships',
            question: "Comment devenir mentor ou partenaire institutionnel ?",
            answer: "Vous pouvez soumettre une demande d'alliance via la page Partenaires ou nous contacter directement avec le sujet 'Partenariat' via notre formulaire dédié."
        }
    ];

    // Filtrage dynamique selon la recherche et la catégorie
    const filteredFaqs = faqData.filter((item) => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const matchesQuery = searchQuery.trim() === '' ||
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesQuery;
    });

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-12 pb-20 pt-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* 1. Header & Recherche FAQ */}
                <div className="text-center space-y-4">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide inline-block">
                        Centre d'aide & Assistance
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                        Foire Aux Questions
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-xl mx-auto">
                        Trouvez rapidement des réponses claires sur le fonctionnement de TALENTA, les formations, financements et partenariats.
                    </p>
                    <div className="pt-2">
                        <SearchFAQ searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                    </div>
                </div>

                {/* 2. Catégories de questions */}
                <Categories
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

                {/* 3. Liste des Accordéons */}
                <Accordion items={filteredFaqs} searchQuery={searchQuery} />

                {/* 4. Bloc d'aide si la réponse n'a pas été trouvée */}
                <ContactSupport />
            </div>
        </div>
    );
}