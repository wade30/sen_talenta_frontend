import { memo, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, BookOpen, Compass, Image, Route, Users } from 'lucide-react';

import Hero from './Hero.jsx';
import Piliers from './Piliers.jsx';
import ProjetsRail from './ProjetsRail.jsx';
import Parcours from './Parcours.jsx';
import Confiance from './Confiance.jsx';
import Manifeste from './Manifeste.jsx';
import FeaturedTalents from './FeaturedTalents.jsx';
import FeaturedTraining from './FeaturedTraining.jsx';
import OffresApercu from './OffresApercu.jsx';
import Partners from './Partners.jsx';
import FAQ from './FAQ.jsx';

const RESSOURCES = [
    { id: 'formations', label: 'Formations', Icone: BookOpen, Contenu: FeaturedTraining },
    { id: 'accompagnement', label: 'Accompagnement', Icone: Compass, Contenu: Piliers },
];

const SECTIONS = [
    { id: 'projets-accueil', label: 'Projets', Icone: Image },
    { id: 'parcours-accueil', label: 'Parcours', Icone: Route },
    { id: 'ressources-accueil', label: 'Ressources', Icone: BookOpen },
    { id: 'talents-accueil', label: 'Talents', Icone: Users },
];

const ENTREES = [
    '.talenta-home-projects .talenta-home-heading',
    '.talenta-route-map',
    '.talenta-home-trust',
    '.talenta-home-resources > .st-shell > .talenta-home-heading',
    '.talenta-home-talents__grid',
    '.talenta-manifeste__intro',
    '.talenta-home-help__grid',
].join(', ');

const Home = memo(function Home() {
    const [ressource, setRessource] = useState(RESSOURCES[0].id);
    const onglets = useRef(null);
    const accueil = useRef(null);

    useEffect(() => {
        if (typeof IntersectionObserver !== 'function') return;

        const observateur = new IntersectionObserver((entrees) => {
            for (const { target, isIntersecting } of entrees) {
                if (!isIntersecting) continue;
                target.setAttribute('data-entree-accueil', '');
                observateur.unobserve(target);
            }
        }, { threshold: 0.12 });

        accueil.current.querySelectorAll(ENTREES).forEach((element) => observateur.observe(element));
        return () => observateur.disconnect();
    }, []);

    function naviguer(event, index) {
        const destinations = {
            ArrowLeft: (index + RESSOURCES.length - 1) % RESSOURCES.length,
            ArrowRight: (index + 1) % RESSOURCES.length,
            Home: 0,
            End: RESSOURCES.length - 1,
        };
        const destination = destinations[event.key];
        if (!Number.isInteger(destination)) return;

        event.preventDefault();
        setRessource(RESSOURCES[destination].id);
        onglets.current.querySelectorAll('[role="tab"]')[destination].focus();
    }

    return (
        <div ref={accueil} className="st-page st-home">
            <Hero />
            <nav className="talenta-home-index" aria-label="Dans cette page">
                <ul className="st-shell">
                    {SECTIONS.map(({ id, label, Icone }) => (
                        <li key={id}>
                            <Link to={{ hash: `#${id}` }} preventScrollReset>
                                <Icone size={21} strokeWidth={1.7} aria-hidden="true" />
                                <span>{label}</span>
                                <ArrowDown size={16} aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <ProjetsRail />

            <div id="parcours-accueil" className="talenta-home-guide talenta-tisse">
                <div className="st-shell">
                    <Parcours />
                    <Confiance />
                </div>
            </div>

            <section id="ressources-accueil" className="talenta-home-resources talenta-tisse talenta-tisse--foret st-forest" aria-labelledby="ressources-titre">
                <div className="st-shell">
                    <div className="talenta-home-heading">
                        <h2 id="ressources-titre">Les ressources pour créer</h2>
                    </div>
                    <ul ref={onglets} role="tablist" className="talenta-home-studio__switch" aria-label="Explorer les ressources">
                        {RESSOURCES.map(({ id, label, Icone }, index) => (
                            <li key={id} role="presentation">
                                <button
                                    id={`studio-choix-${id}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={ressource === id}
                                    aria-controls={`studio-${id}`}
                                    tabIndex={ressource === id ? 0 : -1}
                                    onClick={() => setRessource(id)}
                                    onKeyDown={(event) => naviguer(event, index)}
                                >
                                    <Icone size={18} aria-hidden="true" />
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    {RESSOURCES.map(({ id, Contenu }) => (
                        <div key={id} id={`studio-${id}`} role="tabpanel" aria-labelledby={`studio-choix-${id}`} hidden={ressource !== id} className="talenta-home-studio__pane">
                            <Contenu />
                        </div>
                    ))}
                </div>
            </section>

            <FeaturedTalents />

            <Manifeste>
                <Partners />
            </Manifeste>

            <div className="talenta-home-help talenta-tisse">
                <div className="st-shell talenta-home-help__grid">
                    <OffresApercu />
                    <FAQ />
                </div>
            </div>
        </div>
    );
});

export default Home;
