import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';

import { secteurLabel } from '@/config/brand.js';
import { fcfa, nombre } from '@/lib/format.js';
import BandeauSecteurs from './BandeauSecteurs.jsx';
import { projets } from './projets.js';

const SELECTION = projets.slice(0, 6);

function avecProjet(courant, index, sens, animer) {
    if (courant.index === index) return courant;
    return { index, precedent: courant.index, sens, animer };
}

export default function ProjetsRail() {
    const [{ index, precedent, sens, animer }, setSelection] = useState({
        index: 1, precedent: null, sens: 1, animer: false,
    });
    const cadre = useRef(null);
    const geste = useRef(null);
    const projet = SELECTION[index];
    const [titre, forme] = projet.titre.split(' — ');
    const progression = Math.max(0, Math.min(100, Math.round(projet.progression) || 0));

    function choisir(suivant, direction, animer, depuisLesVignettes = false) {
        if (suivant === index) return;
        setSelection((courant) => avecProjet(courant, suivant, direction, animer));

        const apercu = cadre.current;
        if (depuisLesVignettes && animer && apercu.getBoundingClientRect().top < 0 && window.matchMedia('(max-width: 47.99rem)').matches) {
            const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            apercu.scrollIntoView({ block: 'start', behavior: reduire ? 'instant' : 'smooth' });
        }
    }

    function deplacer(direction, animer = true) {
        setSelection((courant) => {
            const suivant = (courant.index + SELECTION.length + direction) % SELECTION.length;
            return avecProjet(courant, suivant, direction, animer);
        });
    }

    function naviguer(event) {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (!direction) return;

        event.preventDefault();
        deplacer(direction, false);
    }

    function commencerGeste(event) {
        if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
        geste.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function terminerGeste(event) {
        const depart = geste.current;
        if (depart?.id !== event.pointerId) return;
        geste.current = null;

        const horizontal = event.clientX - depart.x;
        const vertical = event.clientY - depart.y;
        if (Math.abs(horizontal) > Math.max(38, Math.abs(vertical) * 1.4)) {
            deplacer(horizontal < 0 ? 1 : -1);
        }
    }

    function choisirSecteur(secteur, animer) {
        const suivant = SELECTION.findIndex((item) => item.secteur === secteur);
        if (suivant >= 0) choisir(suivant, Math.sign(suivant - index), animer);
    }

    return (
        <section id="projets-accueil" className="talenta-home-projects talenta-tisse" aria-labelledby="projets-une">
            <div className="st-shell">
                <div className="talenta-home-heading">
                    <h2 id="projets-une">Les projets à découvrir</h2>
                    <Link to="/projects" className="st-btn st-btn--outline">
                        Tous les projets <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>

                <div className="talenta-gallery" ref={cadre} data-transition={animer ? 'animee' : 'directe'} onKeyDown={naviguer}>
                    <article id="projet-selectionne" className="talenta-gallery__project" aria-label="Aperçu du projet sélectionné">
                        <div className="talenta-gallery__media">
                            <div
                                className="talenta-gallery__visual"
                                data-sens={sens}
                                onPointerDown={commencerGeste}
                                onPointerUp={terminerGeste}
                                onPointerCancel={() => { geste.current = null; }}
                            >
                                {SELECTION.map((item, i) => (
                                    <img
                                        key={item.id}
                                        data-image-active={index === i}
                                        data-image-precedente={precedent === i}
                                        src={item.image}
                                        alt=""
                                        width="1200"
                                        height="800"
                                        decoding="async"
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                            <div className="talenta-gallery__commande">
                                <span className="talenta-gallery__compteur" aria-hidden="true">
                                    <strong>{index + 1}</strong> sur {SELECTION.length}
                                </span>
                                <div className="talenta-gallery__controls" role="group" aria-label="Changer de projet">
                                    <button type="button" aria-label="Projet précédent" onClick={(event) => deplacer(-1, event.detail > 0)}>
                                        <ArrowLeft size={19} aria-hidden="true" />
                                    </button>
                                    <button type="button" aria-label="Projet suivant" onClick={(event) => deplacer(1, event.detail > 0)}>
                                        <ArrowRight size={19} aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="talenta-gallery__copy st-forest talenta-tisse talenta-tisse--foret">
                            <div>
                                <div className="talenta-gallery__intro" key={projet.id}>
                                    <p className="talenta-gallery__place">
                                        <strong>{secteurLabel(projet.secteur)}</strong>
                                        <span><MapPin size={15} aria-hidden="true" />{projet.ville}</span>
                                    </p>
                                    <h3>{titre}</h3>
                                    {forme && <p className="talenta-gallery__format">{forme}</p>}
                                    <p className="talenta-gallery__summary">{projet.resume}</p>
                                </div>
                                <div className="talenta-gallery__funding" role="group" aria-label="Financement du projet">
                                    <p className="talenta-gallery__rate">
                                        <strong>{progression}<span> %</span></strong>
                                        <span>de l’objectif financé</span>
                                    </p>
                                    <div className="st-meter" aria-hidden="true"><span style={{ width: `${progression}%` }} /></div>
                                    <dl className="talenta-gallery__figures">
                                        <div><dt>Objectif</dt><dd>{fcfa(projet.objectif)}</dd></div>
                                        <div><dt>Contributeurs</dt><dd>{nombre(projet.contributeurs)}</dd></div>
                                    </dl>
                                </div>
                                <Link to={`/projects?secteur=${projet.secteur}`} className="st-btn st-btn--onforest">
                                    Explorer ce secteur <ArrowRight size={15} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </article>
                    <p className="sr-only" role="status">Projet {index + 1} sur {SELECTION.length} · {projet.titre}</p>
                    <ul className="talenta-gallery__choices" aria-label="Exemples de projets">
                        {SELECTION.map((item, i) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    aria-pressed={index === i}
                                    aria-controls="projet-selectionne"
                                    onClick={(event) => choisir(i, Math.sign(i - index), event.detail > 0, true)}
                                >
                                    <span className="talenta-gallery__vignette">
                                        <img src={item.image} alt="" width="240" height="135" loading="lazy" decoding="async" />
                                    </span>
                                    <span className="talenta-gallery__vignette-titre">{item.titre.split(' — ')[0]}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <BandeauSecteurs secteur={projet.secteur} projet={projet} surChoisir={choisirSecteur} />
            </div>
        </section>
    );
}
