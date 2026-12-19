import { HiOutlineShieldCheck } from 'react-icons/hi';

export default function GDPR() {
    return (
        <article>
            <header className="border-b border-[var(--st-line)] pb-6">
                <p className="st-kicker flex items-center gap-2 text-[var(--st-terra)]">
                    <HiOutlineShieldCheck size={15} aria-hidden="true" />
                    Cadre de conformité
                </p>
                <h2 className="!mt-3 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Conformité RGPD &amp; APDP
                </h2>
            </header>

            <p className="!mt-6">
                TALENTA s'aligne sur les normes internationales du Règlement Général sur
                la Protection des Données (RGPD) ainsi que sur la législation de la
                Commission de Protection des Données Personnelles (CDP/APDP) des États
                membres.
            </p>

            <h3>1. Délégué à la protection des données (DPO)</h3>
            <p>
                Pour toute question concernant le traitement de vos données personnelles
                ou pour exercer vos droits informatiques et libertés, vous pouvez
                joindre notre DPO à :{' '}
                <a href="mailto:dpo@talenta.africa">dpo@talenta.africa</a>.
            </p>

            <h3>2. Portabilité des données</h3>
            <p>
                Conformément à la réglementation, vous pouvez demander à recevoir un
                fichier structuré contenant l'ensemble de vos candidatures,
                certifications et données de profil.
            </p>

            <h3>3. Droit à l'oubli</h3>
            <p>
                En demandant la clôture de votre compte, l'intégralité de vos
                informations personnelles identifiables sera supprimée de nos bases de
                données actives sous 30 jours.
            </p>
        </article>
    );
}
