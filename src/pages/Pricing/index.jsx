import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Bell, Check } from 'lucide-react';

import PageHeader from '../../components/v3/PageHeader.jsx';
import { nettoyerTexte } from '@/lib/security.js';
import { interestAPI } from '@/services/api/services.js';

const GRATUIT = [
    'Profil de talent et portfolio',
    'Accès à tous les projets',
    'Ressources de l’Academy et parcours de structuration',
    'Dépôt d’un dossier de projet pour validation',
    'Reçus et historique de vos soutiens',
];

const SERVICES = [
    'Mise en avant d’un projet sur la page d’accueil',
    'Pack de visibilité avec relais sur les réseaux, dans la newsletter et auprès des partenaires',
    'Accompagnement renforcé avec un coach dédié',
    'Rapports détaillés sur les contributeurs',
];

function Offre({ id, nom, tarif, devise, detail, prestations, tone, children }) {
    return (
        <article aria-labelledby={id} className="talenta-pricing-card" data-tone={tone}>
            <div>
                <h2 id={id} className="talenta-pricing-card__name">{nom}</h2>
                <p className="talenta-pricing-card__price">
                    {tarif}{devise && <span>{devise}</span>}
                </p>
                <p className="talenta-pricing-card__description">{detail}</p>
            </div>

            {children}

            <ul className="talenta-pricing-card__features">
                {prestations.map((prestation) => (
                    <li key={prestation}>
                        <Check size={17} strokeWidth={2.35} aria-hidden="true" />
                        <span>{prestation}</span>
                    </li>
                ))}
            </ul>
        </article>
    );
}

export default function Pricing() {
    const [service, setService] = useState('visibilite');
    const [email, setEmail] = useState('');
    const [envoi, setEnvoi] = useState(false);
    const [confirmation, setConfirmation] = useState(false);
    const [erreur, setErreur] = useState('');

    const soumettre = async (e) => {
        e.preventDefault();
        setEnvoi(true);
        setConfirmation(false);
        setErreur('');
        try {
            await interestAPI.subscribe({ email: nettoyerTexte(email), service });
            setConfirmation(true);
            setEmail('');
        } catch (err) {
            setErreur(err.message || 'L’inscription à l’alerte a échoué. Réessayez dans un instant.');
        } finally {
            setEnvoi(false);
        }
    };

    return (
        <div className="st-page talenta-pricing">
            <PageHeader
                className="talenta-pricing__header"
                titre="Les offres SEN TALENTA"
                texte="Préparez votre projet gratuitement. Ajoutez des services de visibilité ou de coaching selon vos besoins."
                fil={[{ label: 'Offres' }]}
            />

            <div className="st-shell talenta-pricing__shell">
                <div className="talenta-pricing__plans">
                    <Offre
                        id="offre-gratuite"
                        nom="Compte gratuit"
                        tarif="0"
                        devise="F CFA"
                        detail="Créez votre profil et préparez votre dossier."
                        prestations={GRATUIT}
                    >
                        <Link to="/auth/register" className="st-btn st-btn--forest talenta-pricing-card__action">
                            Créer un compte
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </Offre>

                    <Offre
                        id="services-sur-devis"
                        nom="Services à la carte"
                        tarif="Sur devis"
                        detail="Visibilité et coaching renforcé. Ouverture à venir."
                        prestations={SERVICES}
                        tone="forest"
                    >
                        <a href="#alerte-offres" className="st-btn st-btn--sun talenta-pricing-card__action">
                            Être prévenu à l’ouverture
                            <ArrowDown size={17} aria-hidden="true" />
                        </a>
                    </Offre>
                </div>

                <section
                    id="alerte-offres"
                    tabIndex={-1}
                    aria-labelledby="alerte-offres-titre"
                    className="talenta-pricing-alert"
                >
                    <div className="talenta-pricing-alert__intro">
                        <Bell size={23} aria-hidden="true" />
                        <div>
                            <h2 id="alerte-offres-titre">Recevoir les tarifs à l’ouverture</h2>
                            <p>Choisissez le service qui vous intéresse et recevez un e-mail quand il sera disponible.</p>
                        </div>
                    </div>

                    <form onSubmit={soumettre} className="talenta-pricing-alert__form">
                        <label htmlFor="offre-service">
                            Service qui vous intéresse
                            <select
                                id="offre-service"
                                name="service"
                                value={service}
                                onChange={(e) => setService(e.target.value)}
                                disabled={envoi}
                                className="st-field"
                            >
                                <option value="visibilite">Mise en avant de projet</option>
                                <option value="pack">Pack de visibilité</option>
                                <option value="coaching">Coaching renforcé</option>
                            </select>
                        </label>

                        <label htmlFor="offre-email">
                            Adresse e-mail
                            <input
                                id="offre-email"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                spellCheck={false}
                                disabled={envoi}
                                placeholder="vous@exemple.com"
                                className="st-field"
                            />
                        </label>

                        <button type="submit" disabled={envoi} className="st-btn st-btn--forest">
                            {envoi ? 'Envoi…' : 'M’inscrire à l’alerte'}
                        </button>

                        <div className="talenta-pricing-alert__status" role="status">
                            {confirmation && (
                                <>
                                    <Check size={17} aria-hidden="true" />
                                    <span>Merci, nous vous écrirons dès que les offres seront ouvertes.</span>
                                </>
                            )}
                        </div>
                        {erreur && <p className="talenta-pricing-alert__error" role="alert">{erreur}</p>}
                    </form>
                </section>
            </div>
        </div>
    );
}
