import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

import { projets } from './projets.js';

export default function Hero() {
    const [recherche, setRecherche] = useState('');
    const naviguer = useNavigate();
    const projet = projets[0];
    const titreProjet = projet.titre.split(' — ')[0];
    const progression = Math.max(0, Math.min(100, Number(projet.progression) || 0));

    const chercher = (event) => {
        event.preventDefault();
        const motCle = recherche.trim();
        naviguer(motCle ? `/projects?${new URLSearchParams({ q: motCle })}` : '/projects');
    };

    return (
        <section className="talenta-opening" aria-labelledby="accueil-titre">
            <div className="st-shell talenta-opening__grid">
            <div className="talenta-opening__texte min-w-0">
                <h1 id="accueil-titre" className="talenta-opening__title">
                    <span className="block">Les talents africains</span>{' '}
                    <em className="block">d’aujourd’hui,</em>{' '}
                    <span className="block max-w-[13ch]">les opportunités de demain.</span>
                </h1>

                <p className="talenta-opening__lead">
                    SEN TALENTA accompagne les créateurs d’Afrique et de la diaspora dans la formation, le mentorat et le financement de leurs projets.
                </p>

                <div className="talenta-opening__actions st-hero-actions">
                    <Link to="/projets/deposer" className="st-btn st-btn--sun">
                        Je porte un projet
                        <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                    <Link to="/projects" className="talenta-opening__explore">
                        Explorer les projets
                    </Link>
                </div>

                <form onSubmit={chercher} role="search" className="talenta-opening__search">
                    <Search size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                    <label htmlFor="recherche-accueil" className="sr-only">Rechercher un projet</label>
                    <input
                        id="recherche-accueil"
                        name="q"
                        type="search"
                        value={recherche}
                        onChange={(event) => setRecherche(event.target.value)}
                        placeholder="Rechercher un projet…"
                        className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none"
                    />
                    <button type="submit" aria-label="Rechercher" className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-white/15">
                        <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                </form>
            </div>

            <div className="talenta-opening__picture">
                <div className="talenta-opening__sun" aria-hidden="true" />
                <div className="talenta-opening__portrait st-arch">
                    <img
                        src="/img/photos/img1.jpeg"
                        alt="Portrait d’une femme en tenue de cérémonie, avec un éventail."
                        width="1195"
                        height="1600"
                        fetchPriority="high"
                        className="size-full object-cover object-[center_28%]"
                    />
                </div>

                <div className="talenta-opening__project">
                    <p className="text-sm text-[var(--st-muted)]">Projet à la une</p>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3">
                        <Link to="/projects" className="font-display text-xl font-semibold text-[var(--st-ink)] underline-offset-4 hover:underline">{titreProjet}</Link>
                        <p className="text-sm font-semibold tabular-nums text-[var(--st-muted)]">{Math.round(progression)} % financé</p>
                    </div>
                    <div className="st-meter mt-2" aria-hidden="true">
                        <span style={{ width: `${progression}%` }} />
                    </div>
                </div>
            </div>
            </div>
        </section>
    );
}
