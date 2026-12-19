import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { COURS } from '@/data/offres.js';

export default function FeaturedTraining() {
    return (
        <section className="talenta-home-resources__academy" aria-labelledby="formations-titre">
            <div className="talenta-home-heading">
                <h2 id="formations-titre">À l’Academy</h2>
                <Link to="/training" className="link-arrow font-semibold">
                    Catalogue des formations <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
            <ul className="talenta-home-courses">
                {COURS.slice(0, 4).map((cours) => (
                    <li key={cours.id}>
                        <Link to={`/training?${new URLSearchParams({ q: cours.titre })}`}>
                            <img src={cours.image} alt="" width="128" height="96" loading="lazy" decoding="async" />
                            <span>
                                <strong>{cours.titre}</strong>
                                <small>{cours.domaine} · {cours.duree}</small>
                            </span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
