import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function Results({ results = [], query }) {
    return (
        <section aria-labelledby="resultats-recherche" className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-5">
                <div className="flex items-center gap-3">
                    <h2 id="resultats-recherche" className="st-kicker text-[var(--st-terra)]">
                        Résultats
                    </h2>
                    <span className="st-num text-[var(--st-muted)]">
                        {String(results.length).padStart(2, '0')}
                    </span>
                </div>
                {query && (
                    <p className="text-[12px] text-[var(--st-muted)]">
                        pour «&nbsp;
                        <span className="font-semibold text-[var(--st-ink)]">{query}</span>
                        &nbsp;»
                    </p>
                )}
            </div>

            <ul className="border-t border-[var(--st-line)]">
                {results.map((item) => (
                    <li
                        key={item.id}
                        className="talenta-result border-b border-[var(--st-line)]"
                    >
                        <Link
                            to={item.link}
                            className="group grid gap-3 py-5 sm:grid-cols-[8rem_1fr_auto] sm:items-start sm:gap-6"
                        >
                            <span className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1">
                                <span className="st-kicker text-[var(--st-terra)]">
                                    {item.typeLabel}
                                </span>
                                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                                    {item.category}
                                </span>
                            </span>

                            <span className="min-w-0">
                                <span className="block font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--st-ink)] transition-colors group-hover:text-[var(--st-terra)] sm:text-[1.25rem]">
                                    {item.title}
                                </span>
                                <span className="mt-1.5 block max-w-[62ch] text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    {item.description}
                                </span>
                            </span>

                            <span className="flex items-center gap-2 self-center font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                                Ouvrir
                                <HiOutlineArrowRight
                                    size={14}
                                    aria-hidden="true"
                                    className="st-arrow"
                                />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
