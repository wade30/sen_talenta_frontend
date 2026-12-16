import { HiOutlineArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

export default function Projects() {
    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Entreprises associées
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Réseau</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] bg-[var(--st-bg)] p-4 ring-1 ring-[var(--st-line)]">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-[var(--st-clay)]">
                        <img src="/img/photos/portfolio-1.jpg" alt="" loading="lazy" className="size-full object-cover" />
                    </div>
                    <div className="min-w-0">
                        <span className="rounded-full bg-[var(--st-clay)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                            Co-fondateur
                        </span>
                        <h3 className="mt-1.5 truncate font-display text-[1.05rem] font-semibold text-[var(--st-ink)]">
                            Dakar Fashion Tech Hub
                        </h3>
                    </div>
                </div>

                <Link
                    to="/projects/1"
                    aria-label="Ouvrir le projet Dakar Fashion Tech Hub"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                >
                    <HiOutlineArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
