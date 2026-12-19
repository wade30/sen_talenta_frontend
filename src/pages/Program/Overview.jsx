import SectionIntro from '../../components/v3/SectionIntro.jsx';

export default function Overview({ data }) {
    return (
        <section aria-labelledby="programme-apercu" className="space-y-8">
            <SectionIntro
                kicker="À propos"
                titreId="programme-apercu"
                titre={
                    <>
                        Le <span className="italic text-[var(--st-terra)]">cadre</span> du
                        programme.
                    </>
                }
                texte="Un accompagnement construit avec les professionnels du secteur, sur des livrables concrets."
                action={<span className="st-num text-[var(--st-muted)]">01</span>}
            />

            <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[var(--st-ink)]">
                {data}
            </p>
        </section>
    );
}
