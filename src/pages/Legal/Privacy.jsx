
export default function Privacy() {
    return (
        <article>
            <header className="border-b border-[var(--st-line)] pb-6">
                <p className="st-kicker text-[var(--st-terra)]">
                    Protection des données personnelles
                </p>
                <h2 className="!mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Politique de confidentialité
                </h2>
            </header>

            <h3>1. Collecte des données</h3>
            <p>
                Nous collectons les données strictement nécessaires au bon
                fonctionnement de nos services : nom, prénom, adresse e-mail, parcours
                professionnel, compétences et ville de résidence.
            </p>

            <h3>2. Utilisation des informations</h3>
            <p>
                Vos données sont utilisées pour personnaliser votre expérience, vous
                notifier des opportunités correspondant à votre profil et vous
                transmettre nos lettres d'information d'industrie.
            </p>

            <h3>3. Partage des données</h3>
            <p>
                TALENTA s'engage à ne jamais vendre ni louer vos données personnelles à
                des tiers à des fins commerciales. Le partage de données se restreint
                aux partenaires de bourses auxquels vous candidatez volontairement.
            </p>

            <h3>4. Vos droits</h3>
            <p>
                Vous disposez à tout moment d'un droit d'accès, de rectification et de
                suppression de vos données personnelles depuis votre espace profil ou
                sur simple e-mail à{' '}
                <a href="mailto:privacy@talenta.africa">privacy@talenta.africa</a>.
            </p>
        </article>
    );
}
