// Location.jsx
import { HiOutlineLocationMarker } from 'react-icons/hi';

function Location({ name, address, format }) {
    const requete = encodeURIComponent(`${name}, ${address}`);

    return (
        <section className="rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-6">
            <h3 className="st-kicker flex items-center gap-2 text-[var(--st-terra)]">
                <HiOutlineLocationMarker size={16} aria-hidden="true" />
                Lieu &amp; format
            </h3>

            <p className="mt-3 text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
                {name}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--st-muted)]">
                {address}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--st-clay)] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                {format}
            </span>

            <a
                href={`https://www.google.com/maps/search/?api=1&query=${requete}`}
                target="_blank"
                rel="noreferrer noopener"
                className="st-btn st-btn--outline st-btn--sm mt-5 w-full"
            >
                Voir l’itinéraire
            </a>
        </section>
    );
}

export default Location;
