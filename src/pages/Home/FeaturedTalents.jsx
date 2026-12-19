import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

const TALENTS = [
    { id: 't1', nom: 'Malick Fall', metier: 'Direction artistique et design', ville: 'Dakar', photo: '/img/avatars/a2.jpg' },
    { id: 't2', nom: 'Selma Camara', metier: 'Réalisation et scénario', ville: 'Saint-Louis', photo: '/img/avatars/a1.jpg' },
    { id: 't3', nom: 'Khadim Ndiaye', metier: 'Production musicale', ville: 'Thiès', photo: '/img/avatars/a4.jpg' },
    { id: 't4', nom: 'Aïda Bâ', metier: 'Stylisme et modélisme 3D', ville: 'Ziguinchor', photo: '/img/avatars/a3.jpg' },
];

export default function FeaturedTalents() {
    const [favoris, setFavoris] = useState({});

    return (
        <section id="talents-accueil" className="talenta-home-talents talenta-tisse" aria-labelledby="talents-titre">
            <div className="st-shell">
                <div className="talenta-home-heading">
                    <h2 id="talents-titre">Talents à découvrir</h2>
                    <Link to="/talents" className="link-arrow font-semibold">
                        Tous les talents <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>
                <p className="talenta-home-talents__description">Exemples de profils, avec des portraits d’illustration.</p>
                <ul className="talenta-home-talents__grid">
                    {TALENTS.map((talent) => (
                        <li key={talent.id}>
                            <Link
                                to={`/talents/${talent.id}`}
                                className="talenta-home-talents__profil"
                                aria-labelledby={`talent-accueil-${talent.id}`}
                            >
                                <div className="talenta-home-talents__portrait">
                                    <img src={talent.photo} alt="Portrait d’illustration" width="640" height="800" loading="lazy" decoding="async" />
                                </div>
                                <div className="talenta-home-talents__bio">
                                    <h3 id={`talent-accueil-${talent.id}`}>
                                        {talent.nom}
                                        <ArrowRight size={16} aria-hidden="true" />
                                    </h3>
                                    <p>{talent.metier}</p>
                                    <p>{talent.ville}</p>
                                </div>
                            </Link>
                            <button
                                type="button"
                                aria-pressed={Boolean(favoris[talent.id])}
                                aria-label={`${favoris[talent.id] ? 'Retirer des favoris' : 'Ajouter aux favoris'} : ${talent.nom}`}
                                onClick={() => setFavoris((precedents) => ({ ...precedents, [talent.id]: !precedents[talent.id] }))}
                            >
                                <Heart size={18} aria-hidden="true" fill={favoris[talent.id] ? 'currentColor' : 'none'} />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
