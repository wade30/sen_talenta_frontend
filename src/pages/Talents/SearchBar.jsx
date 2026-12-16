import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';

export default function SearchBar({ value = '', onChange }) {
    return (
        <div className="group relative w-full">
            <label htmlFor="recherche-talents" className="sr-only">
                Rechercher un talent, une compétence, une ville
            </label>

            <HiOutlineSearch
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--st-muted)] transition-colors group-focus-within:text-[var(--st-terra)]"
                aria-hidden="true"
            />

            <input
                id="recherche-talents"
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Rechercher un artiste, une compétence, une ville…"
                className="st-field h-12 !pl-11 !pr-10 text-[14px]"
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    className="absolute right-3.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-[var(--st-muted)] transition-colors hover:bg-[var(--st-clay)] hover:text-[var(--st-ink)]"
                    aria-label="Effacer la recherche"
                >
                    <HiOutlineX size={15} />
                </button>
            )}
        </div>
    );
}
