import Button from '../../components/ui/Button.jsx';

const BLOCS = [
    ['Connexion', ['Jeton d’accès valable 15 minutes, conservé en mémoire uniquement.', 'Session prolongée par un cookie HttpOnly, Secure et SameSite=Strict : illisible par les scripts.', 'Double vérification (code à 6 chiffres) pour les comptes administrateurs, les retraits et les opérations sensibles.', 'Nombre de tentatives limité sur la connexion et le paiement.']],
    ['Paiements', ['Aucun numéro de carte ni code secret n’est conservé : Wave, Orange Money, Free Money et Stripe traitent la saisie.', 'Chaque confirmation de paiement est vérifiée par signature cryptographique avant d’être prise en compte.', 'Chaque mouvement est tracé et donne lieu à un reçu.']],
    ['Fonds', ['Les montants collectés sont libérés par jalons, après contrôle de l’avancement.', 'Les porteurs de projets et les investisseurs passent par une vérification d’identité (KYC).', 'Un cadre juridique et des partenaires financiers réglementés sont en cours de définition avant l’ouverture de la collecte réelle.']],
    ['Données personnelles', ['Collecte limitée à ce qui est nécessaire, dans le respect de la protection des données (CDP / RGPD).', 'Journaux structurés conservés pour les audits de conformité.']],
];

export default function Trust() {
    return (
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <h1 className="text-4xl font-extrabold sm:text-5xl">Comment nous protégeons vos fonds et vos données</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-700 dark:text-slate-200">Une plateforme qui manipule de l’argent doit expliquer ce qu’elle fait. Voici nos engagements, sans jargon.</p>
            <div className="mt-10 space-y-10">
                {BLOCS.map(([titre, points]) => (
                    <section key={titre} aria-labelledby={`t-${titre}`} className="grid gap-4 border-t border-slate-200 pt-6 md:grid-cols-[200px_1fr] dark:border-slate-800">
                        <h2 id={`t-${titre}`} className="text-2xl font-bold">{titre}</h2>
                        <ul className="space-y-3 text-lg text-slate-700 dark:text-slate-200">{points.map((p) => <li key={p} className="border-l-2 border-amber-400 pl-4">{p}</li>)}</ul>
                    </section>
                ))}
            </div>
            <div className="mt-12 flex flex-wrap gap-3"><Button to="/faq" variante="contour">Questions fréquentes</Button><Button to="/contact">Poser une question</Button></div>
        </div>
    );
}
