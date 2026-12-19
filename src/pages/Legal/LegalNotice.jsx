
const ATTRIBUTIONS = [
    ['Atelier de céramique au Village des Arts', 'Atelier_de_céramique_au_Village_des_Arts.jpg', 'Kalamuh 045', '4.0'],
    ['Atelier de couture dans la Médina', 'Atelier_de_couture,_Medina,_Dakar,_Sénégal.jpg', 'Julien saison', '4.0'],
    ['Artisan du Village des Arts de Dakar', 'Artisan_du_Sénégal.jpg', 'Kabkia', '4.0'],
    ['Musiciens à Dakar', 'SenegalMusic.jpg', 'Erica Kowal', '2.0'],
    ['Tournage à Dakar de Bandit Cinéma', 'Tournage_du_documentaire_Bandit_Cinéma_à_Dakar_02.JPG', 'Franck.schneider', '3.0'],
];

export default function LegalNotice() {
    return (
        <article>
            <header className="border-b border-[var(--st-line)] pb-6">
                <p className="st-kicker text-[var(--st-terra)]">Éditeur et hébergeur</p>
                <h2 className="!mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Mentions légales
                </h2>
            </header>

            <h3>1. Éditeur de la plateforme</h3>
            <p>
                Le site <strong>TALENTA.AFRICA</strong> est édité par la société
                TALENTA SAS, au capital de 10.000.000 XOF.
                <br />
                Siège social : Immeuble TALENTA Hub, Avenue Cheikh Anta Diop, Fann,
                Dakar, Sénégal.
                <br />
                NINEA : 008923412 2V3 — RCCM : SN-DKR-2025-B-12345.
            </p>

            <h3>2. Direction de la publication</h3>
            <p>
                Directeur de la publication : Équipe de Direction TALENTA.
                <br />
                E-mail de contact :{' '}
                <a href="mailto:legal@talenta.africa">legal@talenta.africa</a>
            </p>

            <h3>3. Hébergement</h3>
            <p>
                La plateforme est hébergée sur des infrastructures cloud sécurisées à
                haute disponibilité.
                <br />
                Serveurs hébergés en centres de données certifiés ISO 27001.
            </p>

            <h3 id="attributions-visuelles" className="scroll-mt-24">Photographies sous licence Creative Commons</h3>
            <p>Les photographies ci-dessous ont été redimensionnées ou recadrées.</p>
            <ul>
                {ATTRIBUTIONS.map(([titre, fichier, auteur, licence]) => (
                    <li key={fichier}>
                        <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fichier)}`}>{titre}</a>{' '}
                        par {auteur}, sous licence{' '}
                        <a href={`https://creativecommons.org/licenses/by-sa/${licence}/`}>CC BY-SA {licence}</a>.
                    </li>
                ))}
            </ul>
        </article>
    );
}
