import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AudioLines, ClipboardCheck, Sprout, Wallet } from 'lucide-react';

import { PARCOURS } from '@/config/brand.js';

const ACTIONS = {
    structurer: { url: '/programs', texte: 'Voir les programmes', Icone: Sprout },
    valider: { url: '/projets/deposer', texte: 'Déposer un dossier', Icone: ClipboardCheck },
    financer: { url: '/projects', texte: 'Explorer les projets', Icone: Wallet },
    developper: { url: '/training', texte: 'Découvrir les formations', Icone: AudioLines },
};

export default function Parcours() {
    const [index, setIndex] = useState(0);
    const etape = PARCOURS[index];
    const { url, texte, Icone } = ACTIONS[etape.id];

    return (
        <section className="talenta-home-steps" aria-labelledby="parcours-titre">
            <div className="talenta-home-heading">
                <h2 id="parcours-titre">De l’idée au financement</h2>
                <Link to="/ecosystem" className="link-arrow font-semibold">
                    Voir le parcours complet <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>

            <ol aria-label="Les étapes du parcours" className="talenta-route-map">
                {PARCOURS.map((item, i) => (
                    <li key={item.id}>
                        <button
                            type="button"
                            aria-pressed={index === i}
                            aria-controls="accueil-etape"
                            onClick={() => setIndex(i)}
                        >
                            <span aria-hidden="true">{i + 1}</span>
                            {item.titre}
                        </button>
                    </li>
                ))}
            </ol>

            <div id="accueil-etape" className="talenta-route-map__detail st-forest talenta-tisse talenta-tisse--foret">
                <div key={etape.id} className="talenta-route-map__panel">
                    <Icone size={30} strokeWidth={1.55} aria-hidden="true" />
                    <div>
                        <h3>{etape.titre}</h3>
                        <p>{etape.texte}</p>
                    </div>
                    <Link to={url} className="st-btn st-btn--sun">
                        {texte} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>
            </div>
            <p className="sr-only" role="status">{etape.titre}. {etape.texte}</p>
        </section>
    );
}
