/** Une option de filtre V3 : bouton radio natif, accessible au clavier. */
export default function Choix({ nom, valeur, courant, onChange, children }) {
    const actif = courant === valeur;

    return (
        <label
            className={`flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-3 py-1.5 text-sm transition-colors focus-within:outline focus-within:outline-offset-2 focus-within:outline-[var(--st-terra)] ${
                actif
                    ? 'bg-[var(--st-forest)] text-[var(--st-on-forest)]'
                    : 'text-[var(--st-muted)] hover:bg-[var(--st-clay)] hover:text-[var(--st-ink)]'
            }`}
        >
            <input
                type="radio"
                name={nom}
                checked={actif}
                onChange={() => onChange(valeur)}
                className="size-3.5 shrink-0 accent-[var(--st-terra)]"
            />
            {children}
        </label>
    );
}
