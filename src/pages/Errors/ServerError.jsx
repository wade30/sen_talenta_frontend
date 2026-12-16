import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import ErrorPage from './ErrorPage.jsx';

export default function ServerError() {
    return (
        <ErrorPage
            code="500"
            kicker="Erreur serveur"
            titre={
                <>
                    Quelque chose a{' '}
                    <span className="italic text-[var(--st-terra)]">cassé</span>.
                </>
            }
            texte="Un problème inattendu est survenu de notre côté. L’équipe technique est notifiée et travaille à la résolution. Réessayez dans quelques instants."
            actions={
                <>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="st-btn st-btn--forest"
                    >
                        Réessayer
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </button>
                    <Link to="/" className="st-btn st-btn--outline">
                        Retour à l’accueil
                    </Link>
                </>
            }
        />
    );
}
