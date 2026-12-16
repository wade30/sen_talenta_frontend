
export default function Biography({ bio }) {
    const content = bio || 'Spécialisé en design d\'identité et en branding culturel, je fusionne l\'esthétique minimale contemporaine avec les motifs géométriques traditionnels d\'Afrique de l\'Ouest. Mon objectif est d\'aider les marques locales à se structurer et à obtenir un impact fort sur la scène internationale.';

    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Parcours & démarche
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Bio</span>
            </div>

            <p className="mt-5 text-[14px] leading-7 text-[var(--st-muted)] sm:text-[15px]">
                {content}
            </p>
        </section>
    );
}
