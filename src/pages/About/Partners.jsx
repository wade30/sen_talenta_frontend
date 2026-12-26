const PARTENAIRES = ['Fadioum Hip Hop', 'Naatangue IN', 'Univers de la Tech'];

export default function Partners() {
    return (
        <section
            aria-labelledby="about-partenaires"
            className="border-t border-[var(--st-line)] pt-8"
        >
            <h2
                id="about-partenaires"
                className="st-kicker text-[var(--st-muted)]"
            >
                En synergie institutionnelle et technologique avec
            </h2>

            <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-4">
                {PARTENAIRES.map((nom) => (
                    <li
                        key={nom}
                        className="font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--st-ink)] opacity-60 transition-opacity hover:opacity-100"
                    >
                        {nom} sidy
                    </li>
                ))}
            </ul>
        </section>
    );
}
