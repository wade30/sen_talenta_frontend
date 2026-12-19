import { Link } from 'react-router-dom';

/** Carte d'Afrique aux couleurs wax (logo de la présentation V1). */
export function Marque({ taille = 40 }) {
    return <img src="/img/logo-afrique.png" alt="" width={taille} height={taille} className="shrink-0 object-contain" style={{ height: taille, width: 'auto' }} />;
}

export default function Logo({ to = '/', clair = false, compact = false }) {
    return (
        <Link to={to} className="inline-flex items-center gap-2.5" aria-label="SEN TALENTA - accueil">
            <Marque />
            {!compact && (
                <span className={`logo-wordmark text-xl font-extrabold uppercase leading-[0.9] tracking-tight ${clair ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    SEN<br />TALENTA
                </span>
            )}
        </Link>
    );
}
