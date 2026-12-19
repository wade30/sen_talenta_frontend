import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import ErrorPage from './ErrorPage.jsx';

export default function Forbidden() {
    return (
        <ErrorPage
            code="403"
            kicker="Accès refusé"
            titre={
                <>
                    Vous n’avez pas les{' '}
                    <span className="italic text-[var(--st-terra)]">droits</span>.
                </>
            }
            texte="Votre compte ne dispose pas des permissions nécessaires pour consulter cette ressource. Si vous pensez qu’il s’agit d’une erreur, contactez l’administrateur de la plateforme."
            actions={
                <>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="st-btn st-btn--forest"
                    >
                        Page précédente
                    </button>
                    <Link to="/contact" className="st-btn st-btn--outline">
                        Contacter l’équipe
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                </>
            }
        />
    );
}
