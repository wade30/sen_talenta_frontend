// Organizations.jsx
import { HiOutlineOfficeBuilding } from 'react-icons/hi';

import SectionIntro from '../../components/v3/SectionIntro.jsx';

function Organizations({ list = [] }) {
    return (
        <section aria-labelledby="communaute-organisations" className="space-y-8">
            <SectionIntro
                kicker="Structures"
                titreId="communaute-organisations"
                titre={
                    <>
                        Organisations &amp;{' '}
                        <span className="italic text-[var(--st-terra)]">incubateurs</span>.
                    </>
                }
                texte="Les structures qui accompagnent le développement des projets du réseau."
                action={
                    <span className="st-num text-[var(--st-muted)]">
                        {String(list.length).padStart(2, '0')}
                    </span>
                }
            />

            <div className="grid gap-4 sm:grid-cols-2">
                {list.map((org) => (
                    <article
                        key={org.id}
                        className="flex items-start justify-between gap-6 rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-6"
                    >
                        <div className="min-w-0">
                            <span className="st-kicker text-[var(--st-terra)]">{org.type}</span>
                            <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                                {org.name}
                            </h3>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                                {org.location}
                            </p>
                        </div>

                        <div className="shrink-0 border-l border-[var(--st-line)] pl-5 text-right">
                            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                                <HiOutlineOfficeBuilding size={12} aria-hidden="true" />
                                Projets
                            </span>
                            <span className="mt-1 block font-display text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-[var(--st-terra)]">
                                {org.projects}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Organizations;
