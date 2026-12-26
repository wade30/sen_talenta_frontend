import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchFAQ({ searchQuery, onSearchChange }) {
    return (
        <div>
            <label htmlFor="recherche-faq" className="sr-only">
                Rechercher dans la FAQ
            </label>
            <div className="relative">
                <HiOutlineSearch
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--st-terra)]"
                />
                <input
                    id="recherche-faq"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Financement, attestation…"
                    className="st-field h-12 !pl-11 !pr-11"
                />
                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label="Effacer la recherche"
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)]"
                    >
                        <HiOutlineX size={17} aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
}
