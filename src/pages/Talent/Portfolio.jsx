
const CREATIONS = [
    { title: "Identité Visuelle Dakar Hub", type: "Branding", img: "/img/photos/portfolio-3.jpg" },
    { title: "Interface Mobile Naatangue", type: "UI/UX Design", img: "/img/photos/portfolio-5.jpg" }
];

export default function Portfolio() {
    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Vitrine de réalisations
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Portfolio</span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CREATIONS.map((work, idx) => (
                    <article
                        key={idx}
                        className="group overflow-hidden rounded-[1.25rem] bg-[var(--st-bg)] ring-1 ring-[var(--st-line)]"
                    >
                        <div className="st-zoom aspect-[4/3] w-full overflow-hidden bg-[var(--st-clay)]">
                            <img
                                src={work.img}
                                alt={work.title}
                                loading="lazy"
                                className="size-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <p className="st-kicker text-[var(--st-terra)]">{work.type}</p>
                            <h3 className="mt-1.5 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-[var(--st-ink)]">
                                {work.title}
                            </h3>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
