import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

/** En-tête commun des catalogues, des pages d’information et des fiches. */
export default function PageHeader({
    titre,
    texte,
    actions,
    image,
    imageAlt = '',
    aside,
    fil = [],
    meta,
    stats = [],
    tone = 'light',
    className = '',
    titreClassName = '',
}) {
    return (
        <header className={`talenta-chapo ${className}`} data-tone={tone}>
            <div className="st-shell st-page-header" data-tone={tone}>
            {(fil.length > 0 || meta) && (
                <div className="st-page-header__context">
                    {fil.length > 0 && (
                        <nav aria-label="Fil d’Ariane">
                            <ol>
                                <li><Link to="/">Accueil</Link></li>
                                {fil.map((item, i) => {
                                    const current = i === fil.length - 1;
                                    return (
                                        <li key={`${item.label}-${i}`}>
                                            <ChevronRight size={13} aria-hidden="true" />
                                            {item.to && !current ? (
                                                <Link to={item.to}>{item.label}</Link>
                                            ) : (
                                                <span aria-current={current ? 'page' : undefined}>{item.label}</span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>
                    )}
                    {meta && <span>{meta}</span>}
                </div>
            )}

            <div className="st-page-header__body" data-media={Boolean(image || aside)}>
                <div className="st-page-header__copy">
                    <h1 className={`st-page-header__title ${titreClassName}`}>{titre}</h1>
                    {texte && <p className="st-page-header__lead">{texte}</p>}
                    {actions && <div className="st-page-header__actions">{actions}</div>}
                </div>

                {image ? (
                    <div className="st-page-header__image">
                        <img src={image} alt={imageAlt} width="800" height="450" fetchPriority="high" decoding="async" />
                    </div>
                ) : aside}
            </div>

            {stats.length > 0 && (
                <dl className="st-page-header__facts">
                    {stats.map(({ label, valeur }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{valeur}</dd>
                        </div>
                    ))}
                </dl>
            )}
            </div>
        </header>
    );
}

export function LienAction({ to, children, tone = 'light' }) {
    return (
        <Link
            to={to}
            className={`link-arrow text-sm font-semibold transition-colors ${
                tone === 'forest'
                    ? 'text-[var(--st-sun)] hover:text-white'
                    : 'text-[var(--st-forest)] hover:text-[var(--st-terra)] dark:text-[var(--st-sun)]'
            }`}
        >
            {children}
            <ArrowRight size={13} aria-hidden="true" />
        </Link>
    );
}
