import { HiChevronDown } from 'react-icons/hi';

export default function Sort({ value = 'popular', onChange }) {
    return (
        <div className="flex shrink-0 items-center gap-2.5">
            <label
                htmlFor="tri-talents"
                className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--st-muted)]"
            >
                Trier
            </label>

            <div className="relative inline-block">
                <select
                    id="tri-talents"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="h-10 appearance-none rounded-full border border-[var(--st-line)] bg-[var(--st-card)] pl-4 pr-9 text-[12px] font-semibold text-[var(--st-ink)] outline-none transition-colors hover:border-[var(--st-ink)] focus-visible:border-[var(--st-forest)]"
                >
                    <option value="popular">Popularité</option>
                    <option value="recent">Nouveaux membres</option>
                    <option value="experience">Années d'expérience</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--st-muted)]">
                    <HiChevronDown size={14} />
                </div>
            </div>
        </div>
    );
}
