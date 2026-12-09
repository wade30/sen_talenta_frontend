// EventGrid.jsx
import EventCard from './EventCard';

export default function EventGrid({ events = [] }) {
    if (!events.length) {
        return (
            <div className="text-center py-12 text-slate-500 text-xs font-bold ">
                Aucun événement trouvé pour ces critères.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
                <EventCard key={event.id} event={event} />
            ))}
        </div>
    );
}

