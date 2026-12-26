import { HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight } from 'react-icons/hi';

export default function Pagination({ current = 1, totalPages = 1, onPageChange }) {
    const isFirstPage = current <= 1;
    const isLastPage = current >= totalPages;

    return (
        <nav
            aria-label="Pagination"
            className="flex w-full items-center justify-between border-t border-[var(--st-line)] pt-6"
        >
            <button
                type="button"
                disabled={isFirstPage}
                onClick={() => onPageChange(current - 1)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-4 text-[12px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Page précédente"
            >
                <HiOutlineArrowNarrowLeft size={15} aria-hidden="true" />
                Précédent
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                Page <span className="font-bold text-[var(--st-ink)]">{current}</span>
                {totalPages > 1 && ` / ${totalPages}`}
            </span>

            <button
                type="button"
                disabled={isLastPage}
                onClick={() => onPageChange(current + 1)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-4 text-[12px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Page suivante"
            >
                Suivant
                <HiOutlineArrowNarrowRight size={15} aria-hidden="true" />
            </button>
        </nav>
    );
}
