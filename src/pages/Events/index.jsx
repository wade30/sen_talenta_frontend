import { useState } from 'react';
import Hero from './Hero';
import Calendar from './Calendar';
import Filters from './Filters';
import EventGrid from './EventGrid';
import Pagination from './Pagination';

export default function Events() {
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedType, setSelectedType] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);

    // Données de démonstration pour les événements TALENTA (Année 2026)
    const mockEvents = [
        {
            id: 'dakar-music-forum-2026',
            title: 'Dakar Music Business Forum 2026',
            category: 'Musique',
            type: 'Conférence & Networking',
            date: '15 Aout 2026',
            time: '09:00 - 18:00',
            location: 'Musée des Civilisations Noires, Dakar',
            format: 'Présentiel',
            price: 'Entrée Libre',
            organizer: 'Talenta Music Group',
            description: 'Le rendez-vous incontournable des acteurs majeurs de l\'industrie musicale africaine : tables rondes, showcases et opportunités d\'investissement.'
        },
        {
            id: 'masterclass-financement-cinema-2026',
            title: 'Masterclass : Pitcher son film aux fonds internationaux',
            category: 'Cinéma',
            type: 'Masterclass / Workshop',
            date: '02 Septembre 2026',
            time: '15:00 - 17:30',
            location: 'En Ligne (Live Stream)',
            format: 'Distanciel',
            price: 'Gratuit pour les membres',
            organizer: 'Naatangue EdTech',
            description: 'Apprenez à structurer votre dossier artistique et à convaincre les coproducteurs lors des marchés du film.'
        }
    ];

    const handleDateSelect = (date) => {
        setSelectedDate(date);
        setCurrentPage(1);
    };

    const handleFilterChange = (filterType, value) => {
        if (filterType === 'category') setSelectedCategory(value);
        if (filterType === 'type') setSelectedType(value);
        setCurrentPage(1);
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-12 pb-16">
            {/* 1. Hero Section */}
            <Hero />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* 2. Calendrier & Vue par date */}
                <Calendar
                    selectedDate={selectedDate}
                    onSelectDate={handleDateSelect}
                />

                {/* 3. Filtres par catégorie et format */}
                <Filters
                    selectedCategory={selectedCategory}
                    selectedType={selectedType}
                    onFilterChange={handleFilterChange}
                />

                {/* 4. Grille des Événements */}
                <EventGrid
                    events={mockEvents}
                    selectedDate={selectedDate}
                    category={selectedCategory}
                    type={selectedType}
                />

                {/* 5. Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={3}
                    onPageChange={(page) => setCurrentPage(page)}
                />
            </div>
        </div>
    );
}