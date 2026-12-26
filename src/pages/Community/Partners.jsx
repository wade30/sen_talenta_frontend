// Partners.jsx

export function Partners({ list = [] }) {
    return (
        <section aria-labelledby="communaute-partenaires" className="space-y-4">
            <h2
                id="communaute-partenaires"
                className="st-kicker text-[var(--st-muted)]"
            >
                Partenaires réseau &amp; institutionnels
            </h2>

            <ul className="flex flex-wrap items-center gap-2">
                {list.map((partner) => (
                    <li
                        key={partner}
                        className="rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--st-ink)]"
                    >
                        {partner}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Partners;
