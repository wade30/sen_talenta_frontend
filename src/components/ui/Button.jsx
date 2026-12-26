import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn.js';

const VARIANTES = {
    primaire: 'bg-[var(--st-terra)] text-[#fff8ed] hover:bg-[var(--st-terra-deep)]',
    soleil: 'bg-[var(--st-sun)] text-[#14231c] hover:bg-[#ffd166]',
    contour: 'border border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] hover:border-[var(--st-ink)]',
    discret: 'text-[var(--st-terra)] hover:bg-[var(--st-clay)]',
    lien: 'text-[var(--st-muted)] hover:text-[var(--st-ink)]',
    fantome: 'border border-white/25 bg-white/5 text-[var(--st-on-forest)] backdrop-blur hover:bg-white/10',
    danger: 'bg-rose-700 text-white hover:bg-rose-800',
};
const TAILLES = { sm: 'h-9 px-3.5 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-12 px-6 text-base' };

/** Bouton ou lien selon la présence de `to`. Toujours une cible tactile >= 44 px en taille md/lg. */
export default function Button({ to, href, variante = 'primaire', taille = 'md', chargement = false, className, children, disabled, ...rest }) {
    const classes = cn(
        'inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition duration-200',
        'active:translate-y-px',
        'disabled:pointer-events-none disabled:opacity-50',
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
