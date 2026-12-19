// Sponsors.jsx

function Sponsors({ list = [] }) {
    if (!list.length) return null;

    return (
        <section aria-labelledby="event-partenaires" className="space-y-4 border-t border-[var(--st-line)] pt-6">
            <h2 id="event-partenaires" className="st-kicker text-[var(--st-muted)]">
                Partenaires &amp; sponsors
            </h2>

            <ul className="flex flex-wrap gap-2">
                {list.map((sponsor, idx) => (
                    <li
                        key={idx}
                        className="rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--st-muted)]"
                    >
                        {sponsor}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Sponsors;
