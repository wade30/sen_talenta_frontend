import { HiOutlineShieldCheck } from 'react-icons/hi';

export default function GDPR() {
    return (
        <article className="space-y-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-white [&_h2]:pt-4 [&_p]:text-slate-400 [&_p]:font-medium">
            <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-amber-500 mb-1">
                    <HiOutlineShieldCheck size={20} />
                    <span className="text-[11px] font-mono font-bold ">Cadre de conformité</span>
                </div>
                <h2 className="!text-xl !pt-0">Conformité RGPD & APDP</h2>
            </div>

            <p>
                TALENTA s'aligne sur les normes internationales du Règlement Général sur la Protection des Données (RGPD) ainsi que sur la législation de la Commission de Protection des Données Personnelles (CDP/APDP) des États membres.
            </p>

            <h2>1. Délégué à la Protection des Données (DPO)</h2>
            <p>
                Pour toute question concernant le traitement de vos données personnelles ou pour exercer vos droits informatiques et libertés, vous pouvez joindre notre DPO à : <span className="text-amber-500 font-mono">dpo@talenta.africa</span>.
            </p>

            <h2>2. Portabilité des Données</h2>
            <p>
                Conformément à la réglementation, vous pouvez demander à recevoir un fichier structuré contenant l'ensemble de vos candidatures, certifications et données de profil.
            </p>

            <h2>3. Droit à l'Oubli</h2>
            <p>
                En demandant la clôture de votre compte, l'intégralité de vos informations personnelles identifiables sera supprimée de nos bases de données actives sous 30 jours.
            </p>
        </article>
    );
}