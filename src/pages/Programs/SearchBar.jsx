import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

/**
 * Champ de recherche textuel universel
 * @param {string} value - Valeur actuelle du champ
 * @param {function} onChange - Reçoit la nouvelle valeur textuelle
 * @param {string} placeholder - Placeholder personnalisable
 */
export default function SearchBar({
    value = '',
    onChange,
    placeholder = 'Rechercher un programme, un mot-clé…',
}) {
    const handleChange = (newValue) => {
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div className="relative w-full">
            <label htmlFor="recherche-programmes" className="sr-only">
                Rechercher un programme
            </label>

            <HiOutlineSearch
                size={17}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--st-terra)]"
            />

            <input
                id="recherche-programmes"
                type="search"
                value={value}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={placeholder}
                className="st-field h-12 !pl-11 !pr-11"
            />

            {value && (
                <button
                    type="button"
                    onClick={() => handleChange('')}
                    aria-label="Effacer la recherche"
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                >
                    <HiOutlineX size={16} aria-hidden="true" />
                </button>
            )}
        </div>
    );
}
