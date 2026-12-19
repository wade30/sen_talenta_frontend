import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function Campaigns() {
    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Campagnes en cours
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Collecte</span>
            </div>

            <div className="mt-5 rounded-[1.25rem] bg-[var(--st-bg)] p-5 ring-1 ring-[var(--st-line)]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h3 className="font-display text-[1.1rem] font-semibold leading-snug text-[var(--st-ink)]">
                            Levée de fonds — Atelier Dakar 3D
                        </h3>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                            75 % atteint sur l’objectif global
                        </p>
                    </div>

                    <Link to="/projects/1" className="st-btn st-btn--terra st-btn--sm shrink-0">
                        Voir la collecte
                        <HiOutlineArrowRight size={14} aria-hidden="true" />
                    </Link>
                </div>

                <div className="st-meter mt-4" data-ton="terra">
                    <span style={{ width: '75%' }} />
                </div>
            </div>
        </section>
    );
}
