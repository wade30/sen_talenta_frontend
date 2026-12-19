// Schedule.jsx
import { HiOutlineClock } from 'react-icons/hi';

function Schedule({ items = [] }) {
    return (
        <section aria-labelledby="event-programme" className="space-y-2">
            <div className="flex items-center justify-between gap-4 border-t border-[var(--st-line)] pt-6">
                <h2
                    id="event-programme"
                    className="st-kicker flex items-center gap-2 text-[var(--st-terra)]"
                >
                    <HiOutlineClock size={16} aria-hidden="true" />
                    Programme de la journée
                </h2>
                <span className="st-num text-[var(--st-muted)]">
                    {String(items.length).padStart(2, '0')} temps
                </span>
            </div>

            <ol className="border-t border-[var(--st-line)]">
                {items.map((item, idx) => (
                    <li
                        key={idx}
                        className="grid gap-2 border-b border-[var(--st-line)] py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                    >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--st-terra)]">
                            {item.time}
                        </span>

                        <div className="min-w-0">
                            <h3 className="text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
                                {item.title}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                {item.detail}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default Schedule;
