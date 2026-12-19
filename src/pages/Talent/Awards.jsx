import { HiOutlineTrophy } from 'react-icons/hi2';

const DISTINCTIONS = [
    { titre: 'Prix du Meilleur Court-Métrage', evenement: 'FESPACO 2023' },
    { titre: 'Label Sélection Officielle', evenement: 'Journées Cinématographiques de Carthage' },
];

export default function Awards() {
    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="flex items-center gap-2 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    <HiOutlineTrophy className="text-[var(--st-terra)]" size={19} aria-hidden="true" />
                    Prix & distinctions
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Palmarès</span>
            </div>

            <ul className="mt-4 divide-y divide-[var(--st-line)]">
                {DISTINCTIONS.map((d) => (
                    <li key={d.titre} className="flex items-start gap-3 py-3.5">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-[var(--st-terra)]" />
                        <div className="min-w-0">
                            <p className="text-[13px] font-semibold leading-snug text-[var(--st-ink)]">
                                {d.titre}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                {d.evenement}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
