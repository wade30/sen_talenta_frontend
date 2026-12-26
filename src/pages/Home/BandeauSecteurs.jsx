import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Camera, Clapperboard, Music2, Palette, Shirt } from 'lucide-react';

import { SECTEURS } from '@/config/brand.js';

const DOMAINES = {
    musique: { Icone: Music2, texte: 'Albums, studios et création sonore.' },
    audiovisuel: { Icone: Clapperboard, texte: 'Films, documentaires et productions audiovisuelles.' },
    mode: { Icone: Shirt, texte: 'Collections, ateliers et savoir-faire textiles.' },
    'arts-visuels': { Icone: Palette, texte: 'Peinture, photographie et création dans l’espace public.' },
    contenu: { Icone: Camera, texte: 'Podcasts, vidéos et formats numériques.' },
    evenementiel: { Icone: CalendarDays, texte: 'Festivals, concerts et rencontres culturelles.' },
};

export default function BandeauSecteurs({ secteur, projet, surChoisir }) {
    const details = DOMAINES[secteur];

    return (
        <section className="talenta-secteurs" aria-labelledby="secteurs-accueil">
            <h3 id="secteurs-accueil">Parcourir par secteur</h3>
            <ul aria-label="Secteurs créatifs">
                {SECTEURS.map(({ id, label }) => {
                    const Icone = DOMAINES[id].Icone;
                    return (
                        <li key={id}>
                            <button
                                type="button"
                                aria-pressed={secteur === id}
                                aria-controls="projet-selectionne secteur-selectionne"
                                onClick={(event) => surChoisir(id, event.detail > 0)}
                            >
                                <Icone size={22} strokeWidth={1.75} aria-hidden="true" />
                                {label}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <div id="secteur-selectionne" className="talenta-secteurs__detail">
                <div key={secteur}>
                    <div className="talenta-secteurs__apercu">
                        <img src={projet.image} alt="" width="74" height="56" loading="lazy" decoding="async" />
                        <div>
                            <strong>{projet.titre.split(' — ')[0]}</strong>
                            <p>{details.texte}</p>
                        </div>
                    </div>
                    <Link to={`/projects?secteur=${secteur}`} className="link-arrow font-semibold">
                        Voir les projets du secteur <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
