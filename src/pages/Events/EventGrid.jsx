// EventGrid.jsx
import EventCard from './EventCard';

const CATEGORIES = {
    music: 'Musique',
    cinema: 'Cinéma',
    arts: 'Arts Visuels',
    tech: 'Tech & Créativité',
};

const FORMATS = {
    onsite: 'Présentiel',
    online: 'Distanciel',
};

const MOIS = [
    'Janvier', 'Fevrier', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Aout', 'Septembre', 'Octobre', 'Novembre', 'Decembre',
];

function dateLongue(iso) {
    const [annee, mois, jour] = iso.split('-');
    return `${Number(jour)} ${MOIS[Number(mois) - 1]} ${annee}`;
}

export default function EventGrid({
    events = [],
    selectedDate = null,
    category = 'all',
    type = 'all',
}) {
    const categorie = CATEGORIES[category];
    const format = FORMATS[type];
    const jour = selectedDate ? dateLongue(selectedDate) : null;

    const liste = events.filter(
        (event) =>
            (!categorie || event.category === categorie) &&
            (!format || event.format === format) &&
            (!jour || event.date === jour),
    );

    if (!liste.length) {
        return (
            <section className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] bg-[var(--st-card)] px-6 py-16 text-center">
                <p className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                    Aucun événement pour ces critères.
                </p>
                <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
                    Changez de catégorie, de format ou de date pour retrouver les
                    rendez-vous de la saison.
                </p>
            </section>
        );
    }

    return (
        <section aria-labelledby="agenda-resultats" className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
                <div className="flex items-center gap-3">
                    <h2 id="agenda-resultats" className="st-kicker text-[var(--st-terra)]">
                        {jour ? `Le ${jour}` : 'Prochains rendez-vous'}
                    </h2>
                    <span className="st-num text-[var(--st-muted)]">
                        {String(liste.length).padStart(2, '0')}
                    </span>
                </div>
                <span className="st-kicker text-[var(--st-muted)]">
                    Entrée libre ou sur inscription
                </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {liste.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </section>
    );
}
