// Speakers.jsx
import { HiOutlineUserGroup } from 'react-icons/hi';

function Speakers({ list = [] }) {
    return (
        <section aria-labelledby="event-intervenants" className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-t border-[var(--st-line)] pt-6">
                <h2
                    id="event-intervenants"
                    className="st-kicker flex items-center gap-2 text-[var(--st-terra)]"
                >
                    <HiOutlineUserGroup size={16} aria-hidden="true" />
                    Intervenants &amp; keynotes
                </h2>
                <span className="st-num text-[var(--st-muted)]">
                    {String(list.length).padStart(2, '0')}
                </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                {list.map((speaker, idx) => (
                    <article
                        key={idx}
                        className="rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5"
                    >
                        <div className="st-arch-sm grid size-14 place-items-center overflow-hidden bg-[var(--st-clay)] font-display text-lg font-bold text-[var(--st-terra)]">
                            {speaker.avatar}
                        </div>
                        <h3 className="mt-4 text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
                            {speaker.name}
                        </h3>
                        <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--st-terra)]">
                            {speaker.role}
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-[var(--st-muted)]">
                            {speaker.company}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Speakers;
