import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
        <nav
            aria-label="Pagination des articles"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--st-line)] pt-6"
        >
            <p className="st-kicker hidden text-[var(--st-muted)] sm:block">
                Page {String(currentPage).padStart(2, '0')} /{' '}
                {String(totalPages).padStart(2, '0')}
            </p>

            <div className="mx-auto flex items-center gap-2 sm:mx-0">
                <button
                    type="button"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Page précédente"
                    className="st-btn st-btn--outline st-btn--sm size-10 px-0"
                >
                    <HiChevronLeft size={18} aria-hidden="true" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        aria-current={page === currentPage ? 'page' : undefined}
                        aria-label={`Page ${page}`}
                        data-actif={page === currentPage}
                        className="st-chip size-10 justify-center px-0 tabular-nums"
                    >
                        {page}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Page suivante"
                    className="st-btn st-btn--outline st-btn--sm size-10 px-0"
                >
                    <HiChevronRight size={18} aria-hidden="true" />
                </button>
            </div>
        </nav>
    );
}
