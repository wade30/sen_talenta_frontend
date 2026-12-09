import { useParams } from 'react-router-dom';

import Hero from './Hero';
import Overview from './Overview';
import Objectives from './Objectives';
import Curriculum from './Curriculum';
import Mentors from './Mentors';
import Benefits from './Benefits';
import Requirements from './Requirements';
import Schedule from './Schedule';
import Gallery from './Gallery';
import FAQ from './FAQ';
import Apply from './Apply';

export default function ProgramDetail() {
    const { id } = useParams();

    // Exemple de données simulées pour un programme d'incubation TALENTA
    const programData = {
        id: id || 'incubation-music-2026',
        title: "Incubation & Structuration Music Business",
        subtitle: "Accompagnement intensif pour artistes, managers et producteurs émergents.",
        category: "Musique & Industrie Créative",
        duration: "6 Mois",
        location: "Dakar, Sénégal & Distanciel",
        startDate: "15 Octobre 2026",
        status: "Candidatures Ouvertes",
        overview: "Ce programme a pour objectif de transformer les initiatives artistiques en entreprises créatives viables et bancables dans l'écosystème Fintech/EdTech NAATANGUE IN.",
        objectives: [
            "Maîtriser les contrats d'édition, de distribution et de synchronisation.",
            "Structurer la gouvernance juridique et financière de sa structure.",
            "Préparer une levée de fonds participative sur la plateforme TALENTA."
        ],
        curriculum: [
            { module: "Module 1", title: "Droit d'Auteur & Publishing", duration: "4 semaines" },
            { module: "Module 2", title: "Marketing Digital & Fan Base", duration: "3 semaines" },
            { module: "Module 3", title: "Modèles Économiques & Crowdfunding", duration: "5 semaines" }
        ],
        mentors: [
            { name: "Awa Ndoye", role: "Experte Droit de la Musique", image: "/mentors/awa.jpg" },
            { name: "Mamadou Diallo", role: "Producteur & Investor Relations", image: "/mentors/mamadou.jpg" }
        ],
        requirements: [
            "Avoir au moins un projet artistique ou catalogue déjà produit.",
            "Être disponible 10h par semaine pour les ateliers et sessions de coaching.",
            "Remplir le dossier de candidature en ligne."
        ]
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-16 pb-20">
            {/* 1. Hero & En-tête avec Actions Rapides */}
            <Hero program={programData} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                {/* 2. Aperçu & Objectifs Pédagogiques */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-12">
                        <Overview data={programData.overview} />
                        <Objectives items={programData.objectives} />
                        <Curriculum modules={programData.curriculum} />
                    </div>

                    {/* Sidebar / Calendrier & Avantages */}
                    <div className="space-y-8">
                        <Schedule
                            startDate={programData.startDate}
                            duration={programData.duration}
                            location={programData.location}
                        />
                        <Benefits />
                    </div>
                </div>

                {/* 3. Mentors & Intervenants */}
                <Mentors mentors={programData.mentors} />

                {/* 4. Prérequis & Critères d'Éligibilité */}
                <Requirements list={programData.requirements} />

                {/* 5. Galerie Médias / Immersion */}
                <Gallery />

                {/* 6. Questions Fréquentes */}
                <FAQ />

                {/* 7. Formulaire / Section de Candidature */}
                <Apply programId={programData.id} />
            </div>
        </div>
    );
}