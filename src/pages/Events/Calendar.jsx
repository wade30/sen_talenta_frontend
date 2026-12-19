import { HiOutlineCalendar, HiOutlineX } from 'react-icons/hi';

export default function Calendar({ selectedDate, onSelectDate }) {
    // Semaine type de l'agenda (août 2026)
    const days = [
        { day: 'Lun', date: '10', fullDate: '2026-08-10' },
        { day: 'Mar', date: '11', fullDate: '2026-08-11' },
        { day: 'Mer', date: '12', fullDate: '2026-08-12' },
        { day: 'Jeu', date: '13', fullDate: '2026-08-13' },
        { day: 'Ven', date: '14', fullDate: '2026-08-14' },
        { day: 'Sam', date: '15', fullDate: '2026-08-15', hasEvent: true },
        { day: 'Dim', date: '16', fullDate: '2026-08-16' },
    ];

    return (
        <section
            aria-labelledby="agenda-semaine"
            className="rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:p-7"
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                    id="agenda-semaine"
                    className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]"
                >
                    <HiOutlineCalendar size={16} aria-hidden="true" />
                    Filtrer par date
                </h2>

                <div className="flex items-center gap-4">
                    <span className="st-kicker text-[var(--st-muted)]">
                        10 — 16 août 2026
                    </span>
                    {selectedDate && (
                        <button
                            type="button"
                            onClick={() => onSelectDate(null)}
                            className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                        >
                            <HiOutlineX size={12} aria-hidden="true" />
                            Réinitialiser
                        </button>
                    )}
                </div>
            </div>

            <div className="st-rail mt-5 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-7 sm:overflow-visible">
                {days.map((item) => {
                    const isSelected = selectedDate === item.fullDate;
                    return (
                        <button
                            key={item.fullDate}
                            type="button"
                            onClick={() => onSelectDate(isSelected ? null : item.fullDate)}
                            aria-pressed={isSelected}
                            aria-label={`${item.day} ${item.date} août 2026`}
                            className={`flex min-w-14 shrink-0 snap-start flex-col items-center justify-center gap-1 rounded-[1rem] border px-3 py-3.5 transition-colors ${
                                isSelected
                                    ? 'border-[var(--st-forest)] bg-[var(--st-forest)] text-[var(--st-on-forest)]'
                                    : 'border-[var(--st-line)] bg-[var(--st-bg)] text-[var(--st-ink)] hover:border-[var(--st-ink)]'
                            }`}
                        >
                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] opacity-70">
                                {item.day}
                            </span>
                            <span className="text-[1.15rem] font-semibold leading-none tabular-nums">
                                {item.date}
                            </span>
                            <span
                                aria-hidden="true"
                                className={`mt-0.5 size-1.5 rotate-45 ${
                                    item.hasEvent
                                        ? isSelected
                                            ? 'bg-[var(--st-sun)]'
                                            : 'bg-[var(--st-terra)]'
                                        : 'bg-transparent'
                                }`}
                            />
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
