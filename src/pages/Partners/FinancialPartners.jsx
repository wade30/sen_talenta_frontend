import { HiOutlineArrowRight } from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';

export function FinancialPartners({ list = [] }) {
    return (
        <section aria-labelledby="partenaires-financiers" className="space-y-8">
            <SectionIntro
                kicker="Capacité d’investissement"
                titreId="partenaires-financiers"
                titre={
                    <>
                        Fonds &amp;{' '}
                        <span className="italic text-[var(--st-terra)]">financeurs</span>.
                    </>
                }
                texte="Bailleurs et fonds qui apportent la subvention, l’amorçage et le capital d’impact."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            {list.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                    {list.map((fin) => (
                        <article
                            key={fin.id}
                            className="group st-lift flex flex-col justify-between gap-6 rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] sm:p-7"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <h3 className="font-display text-[1.4rem] font-semibold leading-[1.1] tracking-[-0.025em]">
                                    {fin.name}
                                </h3>
                                <HiOutlineArrowRight
                                    size={16}
                                    aria-hidden="true"
                                    className="st-arrow mt-1 shrink-0 text-[var(--st-sun)]"
                                />
                            </div>

                            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-white/15 pt-4">
                                <p className="max-w-[34ch] text-[13px] leading-relaxed text-[#fbf6e9]/70">
                                    {fin.category}
                                </p>
                                <span className="rounded-full border border-[var(--st-sun)]/40 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--st-sun)]">
                                    {fin.reach}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <p className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] px-6 py-12 text-center text-[13px] text-[var(--st-muted)]">
                    Aucun partenaire financier répertorié pour le moment.
                </p>
            )}
        </section>
    );
}

export default FinancialPartners;
