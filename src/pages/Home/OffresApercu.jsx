import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { FEATURES } from '../../config/features.js';

export default function OffresApercu() {
    if (!FEATURES.freemium) return null;

    return (
        <section className="talenta-home-offer talenta-tisse" aria-labelledby="offres-apercu">
            <div>
                <h2 id="offres-apercu">Votre compte créatif est gratuit</h2>
                <p>Présentez votre travail, préparez votre dossier et retrouvez vos démarches au même endroit.</p>
            </div>
            <div>
                <Link to="/auth/register" className="st-btn st-btn--forest">
                    Créer mon profil <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/pricing" className="link-arrow font-semibold">
                    Comparer les offres <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
