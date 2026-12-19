import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ query, onQueryChange }) {
    return (
        <div>
            <label htmlFor="recherche-globale" className="sr-only">
                Rechercher sur TALENTA
            </label>
            <div className="relative">
                <HiOutlineSearch
                    size={20}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--st-terra)]"
                />
                <input
                    id="recherche-globale"
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder="Formation, événement, article, membre…"
                    className="st-field h-14 !pl-12 !pr-12 text-[15px]"
                    autoComplete="off"
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => onQueryChange('')}
                        aria-label="Effacer la recherche"
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                    >
                        <HiOutlineX size={18} aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
}
