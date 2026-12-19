import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, CreditCard, ListChecks } from 'lucide-react';

import PaymentLogos from '../../components/ui/PaymentLogos.jsx';

const GARANTIES = [
    { titre: 'Dossiers examinés', texte: 'L’équipe examine l’identité du porteur et le dossier avant la mise en ligne.', Icone: ClipboardCheck },
    { titre: 'Paiement chez le prestataire', texte: 'Les informations de carte sont saisies chez le prestataire de paiement.', Icone: CreditCard },
    { titre: 'Fonds versés par étapes', texte: 'Les fonds sont débloqués après vérification de l’avancement du projet.', Icone: ListChecks },
];

export default function Confiance() {
    return (
        <section className="talenta-home-trust talenta-tisse" aria-labelledby="confiance-titre">
            <div className="talenta-home-heading">
                <h2 id="confiance-titre">Soutenir un projet</h2>
            </div>
            <ul>
                {GARANTIES.map(({ titre, texte, Icone }) => (
                    <li key={titre}>
                        <Icone size={20} strokeWidth={1.75} aria-hidden="true" />
                        <div>
                            <h3>{titre}</h3>
                            <p>{texte}</p>
                        </div>
                    </li>
                ))}
            </ul>
            <div id="moyens-de-paiement" className="talenta-home-trust__payments scroll-mt-24">
                <h3>Moyens de paiement</h3>
                <PaymentLogos className="mt-2" />
            </div>
            <Link to="/trust" className="link-arrow font-semibold">
                Les règles de sécurité <ArrowRight size={16} aria-hidden="true" />
            </Link>
        </section>
    );
}
