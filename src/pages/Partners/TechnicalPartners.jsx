import SectionIntro from '../../components/v3/SectionIntro.jsx';

export function TechnicalPartners({ list = [] }) {
    return (
        <section aria-labelledby="partenaires-techniques" className="space-y-8">
            <SectionIntro
                kicker="Outils & infrastructure"
                titreId="partenaires-techniques"
                titre={
                    <>
                        Partenaires techniques &amp;{' '}
                        <span className="italic text-[var(--st-terra)]">LegalTech</span>.
                    </>
                }
                texte="Fournisseurs de solutions technologiques, juridiques et d’hébergement pour les créateurs."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            {list.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                    {list.map((tech, i) => (
                        <article
                            key={tech.id}
                            className="flex items-start gap-4 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:p-6"
                        >
                            <span className="st-num shrink-0 pt-1 text-[var(--st-muted)]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                                <h3 className="text-[14px] font-semibold leading-snug text-[var(--st-ink)]">
                                    {tech.name}
                                </h3>
                                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                    {tech.service}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <p className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] px-6 py-12 text-center text-[13px] text-[var(--st-muted)]">
                    Aucun partenaire technique répertorié pour le moment.
                </p>
            )}
        </section>
    );
}

export default TechnicalPartners;
