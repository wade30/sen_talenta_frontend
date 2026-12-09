import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn.js';

const VARIANTES = {
    primaire: 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-400 dark:text-slate-950 dark:hover:bg-blue-300',
    soleil: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
    contour: 'border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800',
    discret: 'text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-800',
    danger: 'bg-rose-700 text-white hover:bg-rose-800',
};
const TAILLES = { sm: 'h-9 px-3.5 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-12 px-6 text-base' };

/** Bouton ou lien selon la présence de `to`. Toujours une cible tactile >= 44 px en taille md/lg. */
export default function Button({ to, href, variante = 'primaire', taille = 'md', chargement = false, className, children, disabled, ...rest }) {
    const classes = cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150',
        'disabled:cursor-not-allowed disabled:opacity-50',
        VARIANTES[variante], TAILLES[taille], className
    );
    if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
    if (href) return <a href={href} className={classes} {...rest}>{children}</a>;
    return (
        <button className={classes} disabled={disabled || chargement} aria-busy={chargement || undefined} {...rest}>
            {chargement && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />}
            {children}
        </button>
    );
}
