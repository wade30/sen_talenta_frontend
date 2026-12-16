import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

/**
 * Pagination dynamique des programmes.
 * @param {number} current - Page courante
 * @param {number} totalPages - Nombre total de pages
 * @param {function} onPageChange - Callback déclenché au changement de page
 */
export default function Pagination({ current = 1, totalPages = 1, onPageChange }) {
    if (totalPages <= 1) return null;

    const handlePageClick = (page) => {
        if (onPageChange && page !== current && page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <nav
            aria-label="Pagination des programmes"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--st-line)] pt-6"
        >
            <p className="st-kicker hidden text-[var(--st-muted)] sm:block">
                Page {String(current).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
            </p>

            <div className="mx-auto flex items-center gap-2 sm:mx-0">
                <button
                    type="button"
                    onClick={() => handlePageClick(current - 1)}
                    disabled={current === 1}
                    className="st-btn st-btn--outline st-btn--sm size-10 px-0"
                    aria-label="Page précédente"
                >
                    <HiChevronLeft size={18} aria-hidden="true" />
                </button>

                {pages.map((page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => handlePageClick(page)}
                        aria-current={page === current ? 'page' : undefined}
                        data-actif={page === current}
                        className="st-chip size-10 justify-center px-0 tabular-nums"
                    >
                        {page}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={() => handlePageClick(current + 1)}
                    disabled={current === totalPages}
                    className="st-btn st-btn--outline st-btn--sm size-10 px-0"
                    aria-label="Page suivante"
                >
                    <HiChevronRight size={18} aria-hidden="true" />
                </button>
            </div>
        </nav>
    );
}
