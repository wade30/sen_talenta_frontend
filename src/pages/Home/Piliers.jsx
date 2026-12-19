import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CalendarSearch, Handshake } from 'lucide-react';

const RESSOURCES = [
    { titre: 'Accompagnement', texte: 'Travaillez avec un mentor sur votre projet.', lien: '/programs', Icone: Handshake },
    { titre: 'Opportunités', texte: 'Parcourez les appels à projets, bourses et résidences.', lien: '/opportunities', Icone: CalendarSearch },
    { titre: 'Événements', texte: 'Repérez les ateliers et rencontres du secteur.', lien: '/events', Icone: CalendarDays },
];

export default function Piliers() {
    return (
        <section className="talenta-home-resources__guide" aria-labelledby="acces-titre">
            <div className="talenta-home-heading">
                <h2 id="acces-titre">Faire avancer son projet</h2>
            </div>
            <ul className="talenta-home-links">
                {RESSOURCES.map(({ titre, texte, lien, Icone }) => (
                    <li key={lien}>
                        <Link to={lien}>
                            <Icone size={23} aria-hidden="true" />
                            <span><strong>{titre}</strong><small>{texte}</small></span>
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="mt-4 flex justify-center">
                <Link to="/projets/deposer" className="st-btn st-btn--forest">Déposer un projet</Link>
            </div>
        </section>
    );
}
