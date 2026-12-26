import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import ErrorPage from './ErrorPage.jsx';

export default function Unauthorized() {
    return (
        <ErrorPage
            code="401"
            kicker="Session expirée"
            titre={
                <>
                    Reconnectez-vous pour{' '}
                    <span className="italic text-[var(--st-terra)]">continuer</span>.
                </>
            }
            texte="Votre session a expiré ou vous n’êtes pas encore identifié. Connectez-vous pour retrouver votre espace, vos projets et vos candidatures."
            actions={
                <>
                    <Link to="/auth/login" className="st-btn st-btn--forest">
                        Se connecter
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link to="/" className="st-btn st-btn--outline">
                        Retour à l’accueil
                    </Link>
                </>
            }
        />
    );
}
