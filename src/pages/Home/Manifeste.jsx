import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Manifeste({ children }) {
    return (
        <section id="a-propos-accueil" aria-labelledby="mission-accueil" className="talenta-manifeste talenta-tisse">
            <div className="st-shell">
                <div className="talenta-manifeste__intro">
                    <h2 id="mission-accueil" className="talenta-manifeste__title">Une plateforme ancrée au Sénégal</h2>
                    <p className="talenta-manifeste__lead">
                        IMPACT NAATANGUE et Foundiougne Hip Hop portent SEN TALENTA. La plateforme aide les créateurs du Sénégal et de la diaspora à se former, structurer un dossier et financer leur projet.
                    </p>
                    <Link to="/about" className="st-btn st-btn--outline talenta-manifeste__action">
                        Découvrir notre histoire <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                </div>
                <figure className="talenta-manifeste__diptyque">
                    <div>
                        <img
                            src="/img/photos/banniere-projets.jpg"
                            alt="Un artisan assemble des pièces de bois sur son établi."
                            width="1200"
                            height="800"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <div>
                        <img
                            src="/img/editorial/ceramique-dakar.webp"
                            alt="Un artisan décore une poterie à la main."
                            width="1440"
                            height="960"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <figcaption>Dans les ateliers du Village des Arts de Dakar.</figcaption>
                </figure>
            </div>
            {children}
        </section>
    );
}
