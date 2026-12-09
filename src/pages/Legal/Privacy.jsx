
export default function Privacy() {
    return (
        <article className="space-y-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-white [&_h2]:pt-4 [&_p]:text-slate-400 [&_p]:font-medium">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="!text-xl !pt-0">Politique de Confidentialité</h2>
                <p className="text-[11px] text-amber-500 font-mono font-bold mt-1">
                    Protection des données personnelles
                </p>
            </div>

            <h2>1. Collecte des Données</h2>
            <p>
                Nous collectons les données strictement nécessaires au bon fonctionnement de nos services : nom, prénom, adresse e-mail, parcours professionnel, compétences et ville de résidence.
            </p>

            <h2>2. Utilisation des Informations</h2>
            <p>
                Vos données sont utilisées pour personnaliser votre expérience, vous notifier des opportunités correspondant à votre profil et vous transmettre nos lettres d'information d'industrie.
            </p>

            <h2>3. Partage des Données</h2>
            <p>
                TALENTA s'engage à ne jamais vendre ni louer vos données personnelles à des tiers à des fins commerciales. Le partage de données se restreint aux partenaires de bourses auxquels vous candidatez volontairement.
            </p>

            <h2>4. Vos Droits</h2>
            <p>
                Vous disposez à tout moment d'un droit d'accès, de rectification et de suppression de vos données personnelles depuis votre espace profil ou sur simple e-mail à privacy@talenta.africa.
            </p>
        </article>
    );
}