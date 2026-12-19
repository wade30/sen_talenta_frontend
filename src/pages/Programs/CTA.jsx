import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const MISSIONS = [
    'Relire un dossier et aider à préciser le budget',
    'Faire le point sur les étapes du projet',
    'Partager votre expérience du secteur',
];

export default function CTA() {
    return (
        <section id="devenir-mentor" aria-labelledby="programmes-mentorat" className="talenta-mentor talenta-tisse">
            <div className="talenta-mentor__copy">
                <h2 id="programmes-mentorat">Devenez mentor pour un projet créatif</h2>
                <p>Échangez avec l’équipe SEN TALENTA sur votre domaine d’expertise et vos disponibilités.</p>
                <ul>
                    {MISSIONS.map((mission) => (
                        <li key={mission}>
                            <Check size={17} aria-hidden="true" />
                            {mission}
                        </li>
                    ))}
                </ul>
                <Link to="/contact#coordonnees-contact" className="st-btn st-btn--forest">
                    Devenir mentor <ArrowRight size={17} aria-hidden="true" />
                </Link>
            </div>
            <img
                className="talenta-mentor__photo"
                src="/img/photos/banniere-accompagnement.jpg"
                alt="Trois personnes échangent autour d’un ordinateur."
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
            />
        </section>
    );
}
