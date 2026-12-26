import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import ErrorPage from './ErrorPage.jsx';

export default function NotFound() {
    return (
        <ErrorPage
            code="404"
            kicker="Page introuvable"
            titre={
                <>
                    Cette page n’existe{' '}
                    <span className="italic text-[var(--st-terra)]">pas</span>.
                </>
            }
            texte="Le lien est peut-être périmé, la page a été déplacée ou l’adresse comporte une faute. Revenez à l’accueil pour retrouver les projets, les programmes et les opportunités."
            actions={
                <>
                    <Link to="/" className="st-btn st-btn--forest">
                        Retour à l’accueil
                        <HiOutlineArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link to="/opportunities" className="st-btn st-btn--outline">
                        Voir les opportunités
                    </Link>
                </>
            }
        />
    );
}
