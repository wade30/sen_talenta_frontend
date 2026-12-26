import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { BRAND } from '@/config/brand.js';

export default function Partners() {
    return (
        <div className="st-shell">
            <div className="talenta-home-partners">
                <div>
                    <h3>Les porteurs du projet</h3>
                    <ul>{BRAND.porteurs.map((nom) => <li key={nom}>{nom}</li>)}</ul>
                </div>
                <div>
                    <h3>Écosystème</h3>
                    <p>{BRAND.ecosysteme}</p>
                </div>
                <Link to="/partners" className="link-arrow font-semibold">
                    Devenir partenaire <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </div>
    );
}
