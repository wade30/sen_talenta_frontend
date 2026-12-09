import { useParams } from 'react-router-dom';

import Hero from './Hero';
import Description from './Description';
import Speakers from './Speakers';
import Schedule from './Schedule';
import Location from './Location';
import Gallery from './Gallery';
import Sponsors from './Sponsors';
import Register from './Register';

export default function EventDetail() {
    const { id } = useParams();

    // Données fictives d'un événement TALENTA
    const eventData = {
        id: id || 'dakar-music-forum-2026',
        title: "Dakar Music Business Forum 2026",
        category: "Musique & Industrie",
        type: "Conférence & Networking",
        date: "15 Août 2026",
        time: "09:00 - 18:00",
        locationName: "Musée des Civilisations Noires",
        address: "Place de la Gare Ferroviaire, Dakar, Sénégal",
        format: "Présentiel",
        price: "Gratuit (Sur Inscription)",
        description: "Le rendez-vous annuel majeur rassemblant producteurs, labels, artistes et investisseurs de l'industrie musicale africaine. Au programme : conférences, tables rondes sur la monétisation, sessions de networking et showcases d'artistes émergents.",
        speakers: [
            { name: "Samba Diallo", role: "Directeur Général", company: "West Africa Music", avatar: "S" },
            { name: "Fatou Kiné", role: "Directrice Artistique", company: "Talenta Agency", avatar: "F" },
            { name: "Ousmane Sow", role: "Expert IP & Droits d'Auteur", company: "Legal Tech ICC", avatar: "O" }
        ],
        schedule: [
            { time: "09:00 - 10:00", title: "Accueil & Accueil des participants", detail: "Enregistrement et petit-déjeuner de networking." },
            { time: "10:00 - 12:00", title: "Keynote : L'avenir du streaming en Afrique", detail: "Table ronde animée par les experts du secteur." },
            { time: "14:00 - 16:00", title: "Atelier Pratique : Monétiser ses redevances", detail: "Session interactive sur les droits d'auteur." },
            { time: "16:30 - 18:00", title: "Showcases & Clôture", detail: "Prestations live des pépites de la promotion." }
        ],
        gallery: [1, 2, 3],
        sponsors: ["Naatangue IN", "TALENTA Lab", "EdTech Africa", "Culture Fund"]
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-16 pb-20">
            {/* 1. Hero / En-tête */}
            <Hero event={eventData} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Colonne Principale */}
                    <div className="lg:col-span-2 space-y-12">
                        <Description text={eventData.description} />
                        <Schedule items={eventData.schedule} />
                        <Speakers list={eventData.speakers} />
                        <Gallery photos={eventData.gallery} />
                        <Sponsors list={eventData.sponsors} />
                    </div>

                    {/* Sidebar / Inscription & Lieu */}
                    <div className="space-y-8 lg:sticky lg:top-8 h-fit">
                        <Register event={eventData} />
                        <Location name={eventData.locationName} address={eventData.address} format={eventData.format} />
                    </div>
                </div>
            </div>
        </div>
    );
}