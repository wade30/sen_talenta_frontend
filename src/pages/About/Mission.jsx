import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Mission() {
    return (
        <section id="notre-mission" className="talenta-about-intentions__card talenta-tisse" aria-labelledby="mission-titre">
            <h2 id="mission-titre">Notre mission</h2>
            <p>Nous aidons les porteurs de projets culturels à préparer un dossier, à développer leurs compétences et à mobiliser des soutiens pour réaliser leur projet.</p>
            <Link to="/ecosystem" className="link-arrow font-semibold">
                Comprendre le parcours <ArrowRight size={16} aria-hidden="true" />
            </Link>
        </section>
    );
}
