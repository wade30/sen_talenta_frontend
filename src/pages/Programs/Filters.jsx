import { HiOutlineChevronDown } from 'react-icons/hi';

const FILTRES = [
    { id: 'all', label: 'Tous les statuts' },
    { id: 'Ouvert', label: 'Candidatures ouvertes' },
    { id: 'En cours', label: 'En cours' },
    { id: 'Clôturé', label: 'Clôturé' },
];

/**
 * Filtre par statut d'appel.
 * @param {string} selectedFilter - Statut actuellement sélectionné
 * @param {function} onFilterChange - Reçoit l'identifiant du statut
 */
export default function Filters({ selectedFilter = 'all', onFilterChange }) {
    return (
        <div className="flex w-full items-center gap-3 sm:w-auto">
            <label
                htmlFor="filtre-statut-programme"
                className="st-kicker shrink-0 text-[var(--st-muted)]"
            >
                Statut
            </label>

            <div className="relative w-full sm:w-60">
                <select
                    id="filtre-statut-programme"
                    value={selectedFilter}
                    onChange={(e) => onFilterChange && onFilterChange(e.target.value)}
                    className="st-field h-12 cursor-pointer appearance-none !pr-10"
                >
                    {FILTRES.map((option) => (
                        <option key={option.id} value={option.id}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <HiOutlineChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--st-muted)]"
                />
            </div>
        </div>
    );
}
