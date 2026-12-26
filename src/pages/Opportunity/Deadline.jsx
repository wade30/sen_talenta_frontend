// Deadline.jsx
import { HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi';

/** Panneau latéral : clôture + dotation, collé sous la navbar. */
function Deadline({ date, amount }) {
    return (
        <section
            aria-labelledby="opp-deadline"
            className="rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)]"
        >
            <h2 id="opp-deadline" className="st-kicker text-[var(--st-sun)]">
                Dates &amp; dotation
            </h2>

            <dl className="mt-5">
                <div className="flex items-start gap-3 border-t border-white/15 pt-4">
                    <HiOutlineClock
                        size={16}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                    />
                    <div className="min-w-0">
                        <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                            Clôture des candidatures
                        </dt>
                        <dd className="mt-1 text-[14px] font-semibold leading-snug">{date}</dd>
                    </div>
                </div>

                <div className="mt-4 flex items-start gap-3 border-t border-white/15 pt-4">
                    <HiOutlineCurrencyDollar
                        size={16}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                    />
                    <div className="min-w-0">
                        <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                            Dotation / valeur
                        </dt>
                        <dd className="mt-1 font-display text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-[var(--st-sun)]">
                            {amount}
                        </dd>
                    </div>
                </div>
            </dl>

            <a href="#candidature" className="st-btn st-btn--sun mt-6 w-full">
                Déposer un dossier
            </a>
        </section>
    );
}

export default Deadline;
