import SectionIntro from '../../components/v3/SectionIntro.jsx';

export function InstitutionalPartners({ list = [] }) {
    return (
        <section aria-labelledby="partenaires-institutionnels" className="space-y-8">
            <SectionIntro
                kicker="Soutien public"
                titreId="partenaires-institutionnels"
                titre={
                    <>
                        Partenaires{' '}
                        <span className="italic text-[var(--st-terra)]">institutionnels</span>.
                    </>
                }
                texte="Gouvernements, fondations et organismes de régulation qui cadrent et financent l’écosystème."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            {list.length > 0 ? (
                <ul className="border-t border-[var(--st-line)]">
                    {list.map((inst) => (
                        <li
                            key={inst.id}
                            className="grid gap-2 border-b border-[var(--st-line)] py-5 sm:grid-cols-[1fr_12rem] sm:items-center sm:gap-6"
                        >
                            <div className="min-w-0">
                                <h3 className="text-[15px] font-semibold leading-snug text-[var(--st-ink)]">
                                    {inst.name}
                                </h3>
                                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                    {inst.location}
                                </p>
                            </div>

                            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--st-line)] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--st-terra)] sm:justify-self-end">
                                <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                                {inst.type}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] px-6 py-12 text-center text-[13px] text-[var(--st-muted)]">
                    Aucun partenaire institutionnel répertorié pour le moment.
                </p>
            )}
        </section>
    );
}

export default InstitutionalPartners;
