// EventCard.jsx
import { Link } from 'react-router-dom';
import {
    HiOutlineArrowRight,
    HiOutlineClock,
    HiOutlineLocationMarker,
    HiOutlineUser,
} from 'react-icons/hi';

const VISUELS = {
    Musique: '/img/photos/cours-musique.jpg',
    Cinéma: '/img/photos/cours-cinema.jpg',
    'Arts Visuels': '/img/photos/portfolio-3.jpg',
    'Tech & Créativité': '/img/photos/opp-formation.jpg',
};
const VISUEL_DEFAUT = '/img/photos/opp-appel.jpg';

/** "15 Aout 2026" -> { jour: "15", mois: "Aout" } */
function decouperDate(date = '') {
    const [jour = '', mois = ''] = date.split(' ');
    return { jour, mois };
}

export default function EventCard({ event }) {
    const { jour, mois } = decouperDate(event.date);

    return (
        <article className="group st-lift flex h-full flex-col overflow-hidden rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)]">
            <div className="relative">
                <div className="st-zoom aspect-[16/9] overflow-hidden bg-[var(--st-clay)]">
                    <img
                        src={VISUELS[event.category] ?? VISUEL_DEFAUT}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover"
                    />
                </div>

                <div className="absolute left-4 top-4 flex min-w-14 flex-col items-center rounded-[1rem] bg-[var(--st-card)] px-3 py-2 ring-1 ring-black/5 dark:ring-white/10">
                    <span className="font-display text-[1.35rem] font-bold leading-none tracking-[-0.02em] text-[var(--st-ink)]">
                        {jour}
                    </span>
                    <span className="mt-1 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[var(--st-muted)]">
                        {mois}
                    </span>
                </div>

                <span className="absolute bottom-4 left-4 rounded-full bg-[var(--st-forest)] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--st-on-forest)]">
                    {event.format}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="st-kicker text-[var(--st-terra)]">{event.category}</span>
                    <span className="rounded-full bg-[var(--st-clay)] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                        {event.price}
                    </span>
                </div>

                <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--st-ink)]">
                    <Link to={`/events/${event.id}`} className="st-underline">
                        {event.title}
                    </Link>
                </h3>

                <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                    {event.description}
                </p>

                <dl className="mt-5 space-y-1.5 border-t border-[var(--st-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--st-muted)]">
                    <div className="flex items-center gap-2">
                        <dt className="sr-only">Horaire</dt>
                        <HiOutlineClock size={13} aria-hidden="true" className="shrink-0 text-[var(--st-terra)]" />
                        <dd>{event.time}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <dt className="sr-only">Lieu</dt>
                        <HiOutlineLocationMarker size={13} aria-hidden="true" className="shrink-0 text-[var(--st-terra)]" />
                        <dd className="truncate">{event.location}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <dt className="sr-only">Organisateur</dt>
                        <HiOutlineUser size={13} aria-hidden="true" className="shrink-0 text-[var(--st-terra)]" />
                        <dd className="truncate">{event.organizer}</dd>
                    </div>
                </dl>

                <Link
                    to={`/events/${event.id}`}
                    className="st-btn st-btn--forest st-btn--sm mt-5 w-full"
                >
                    Réserver une place
                    <HiOutlineArrowRight size={14} aria-hidden="true" className="st-arrow" />
                </Link>
            </div>
        </article>
    );
}
