
export default function Skills({ skills = [] }) {
    const list = skills.length > 0 ? skills : ["Direction de tournage", "Montage DaVinci", "Scénarisation", "Production exécutive", "Gestion de budget"];

    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Compétences & expertise
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Savoir-faire</span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
                {list.map((s, idx) => (
                    <li
                        key={idx}
                        className="rounded-full bg-[var(--st-clay)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                    >
                        {s}
                    </li>
                ))}
            </ul>
        </section>
    );
}
