// Organizer.jsx
import { HiOutlineBuildingOffice } from 'react-icons/hi2';

function Organizer({ data }) {
    return (
        <section
            aria-labelledby="opp-organisateur"
            className="rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6"
        >
            <h2
                id="opp-organisateur"
                className="st-kicker flex items-center gap-2 text-[var(--st-terra)]"
            >
                <HiOutlineBuildingOffice size={13} aria-hidden="true" />
                Organisé par
            </h2>

            <h3 className="mt-4 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                {data.name}
            </h3>

            <p className="mt-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                {data.description}
            </p>

            {data.website && (
                <a
                    href={data.website}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-block border-t border-[var(--st-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-forest)] underline decoration-1 underline-offset-4 dark:text-[var(--st-sun)]"
                >
                    Site de l’organisation
                </a>
            )}
        </section>
    );
}

export default Organizer;
