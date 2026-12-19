// Author.jsx

export function Author({ author }) {
    return (
        <section className="flex flex-col gap-5 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-6 sm:flex-row sm:items-start sm:p-7">
            <div className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--st-clay)] font-display text-xl font-bold text-[var(--st-terra)] ring-1 ring-[var(--st-line)]">
                {author.avatar}
            </div>

            <div className="min-w-0">
                <p className="st-kicker text-[var(--st-muted)]">Rédigé par</p>
                <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                    {author.name}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-terra)]">
                    {author.role}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--st-muted)]">
                    {author.bio}
                </p>
            </div>
        </section>
    );
}

export default Author;
