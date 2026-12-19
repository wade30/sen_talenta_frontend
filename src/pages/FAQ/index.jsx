import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMail, HiOutlineClock } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';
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
            answer: "TALENTA est la plateforme de référence dédiée aux créateurs, entrepreneurs et professionnels des Industries Culturelles et Créatives (ICC) en Afrique. Elle propose des formations, un réseau d'opportunités, des événements et des solutions de financement.",
        },
        {
            id: 'general-2',
            category: 'general',
            question: "L'inscription sur TALENTA est-elle gratuite ?",
            answer: "Oui, la création d'un compte individuel et l'accès à l'annuaire de la communauté sont 100% gratuits. Certains cours certifiants ou événements exclusifs peuvent nécessiter une inscription spécifique.",
        },
        {
            id: 'courses-1',
            category: 'courses',
            question: 'Comment accéder aux formations et masterclasses ?',
            answer: "Une fois votre compte créé, rendez-vous dans la section 'Formations' ou 'Événements' pour réserver votre place. Les masterclasses en ligne sont accessibles directement via votre espace membre.",
        },
        {
            id: 'courses-2',
            category: 'courses',
            question: "Obtient-on une attestation à la fin d'une masterclass ?",
            answer: "Oui, toutes nos formations délivrent un certificat numérique certifié par TALENTA et ses partenaires académiques une fois l'évaluation validée.",
        },
        {
            id: 'funding-1',
            category: 'funding',
            question: "Comment soumettre un projet pour bénéficier d'une bourse ou d'un financement ?",
            answer: "Consultez régulièrement l'onglet 'Opportunités'. Chaque appel à projets dispose d'un formulaire de candidature guidé où vous pourrez déposer votre pitch deck et vos éléments budgétaires.",
        },
        {
            id: 'partnerships-1',
            category: 'partnerships',
            question: 'Comment devenir mentor ou partenaire institutionnel ?',
            answer: "Vous pouvez soumettre une demande d'alliance via la page Partenaires ou nous contacter directement avec le sujet 'Partenariat' via notre formulaire dédié.",
        },
    ];

    // Filtrage dynamique selon la recherche et la catégorie
    const filteredFaqs = faqData.filter((item) => {
        const matchesCategory =
            selectedCategory === 'all' || item.category === selectedCategory;
        const matchesQuery =
            searchQuery.trim() === '' ||
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesQuery;
    });

    // Compteurs par rubrique
    const counts = faqData.reduce(
        (acc, item) => {
            acc[item.category] = (acc[item.category] ?? 0) + 1;
            return acc;
        },
        { all: faqData.length },
    );

    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <PageHeader
                titre="Questions fréquentes"
                texte="Trouvez des réponses sur les projets, le financement, les formations et les comptes TALENTA."
                fil={[{ label: 'FAQ' }]}
                aside={
                    <div className="rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6 sm:p-7">
                        <p className="st-kicker text-[var(--st-terra)]">Contact direct</p>

                        <ul className="mt-5 space-y-4">
                            <li className="flex items-start gap-3">
                                <HiOutlineMail
                                    size={16}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-[var(--st-terra)]"
                                />
                                <div className="min-w-0">
                                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                        Écrire
                                    </p>
                                    <a
                                        href="mailto:contact@talenta.africa"
                                        className="mt-1 block break-all text-[13px] font-semibold leading-snug text-[var(--st-ink)] transition-colors hover:text-[var(--st-terra)]"
                                    >
                                        contact@talenta.africa
                                    </a>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <HiOutlineClock
                                    size={16}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-[var(--st-terra)]"
                                />
                                <div>
                                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                        Horaires
                                    </p>
                                    <p className="mt-1 text-[13px] font-semibold leading-snug text-[var(--st-ink)]">
                                        Lun – Ven, 08 h 30 – 18 h 30
                                    </p>
                                </div>
                            </li>
                        </ul>

                        <Link
                            to="/contact"
                            className="st-btn st-btn--outline st-btn--sm mt-6 w-full"
                        >
                            Ouvrir un ticket
                        </Link>
                    </div>
                }
            />

            <div className="st-shell mt-10 sm:mt-12">
                <div className="grid gap-9 lg:grid-cols-[17rem_1fr] lg:gap-12">
                    {/* Colonne filtres */}
                    <aside className="h-fit space-y-7 lg:sticky lg:top-24">
                        <SearchFAQ
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                        />
                        <Categories
                            selectedCategory={selectedCategory}
                            onSelectCategory={setSelectedCategory}
                            counts={counts}
                        />
                    </aside>

                    {/* Liste des réponses */}
                    <main className="min-w-0">
                        <div className="mb-4 flex items-end justify-between gap-4">
                            <h2 className="st-kicker text-[var(--st-terra)]">
                                {searchQuery ? 'Résultats' : 'Les réponses'}
                            </h2>
                            <span className="st-num text-[var(--st-muted)]">
                                {String(filteredFaqs.length).padStart(2, '0')} /{' '}
                                {String(faqData.length).padStart(2, '0')}
                            </span>
                        </div>

                        <Accordion
                            items={filteredFaqs}
                            searchQuery={searchQuery}
                        />

                        <div className="mt-10">
                            <ContactSupport />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
