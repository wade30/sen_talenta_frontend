import { HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight } from 'react-icons/hi';

export default function Pagination({ current = 1, totalPages = 1, onPageChange }) {
    const isFirstPage = current <= 1;
    const isLastPage = current >= totalPages;

    return (
        <div className="w-full flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
            {/* Précédent */}
            <button
                disabled={isFirstPage}
                onClick={() => onPageChange(current - 1)}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white disabled:opacity-30 disabled:hover:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed group"
                aria-label="Page précédente"
            >
                <HiOutlineArrowNarrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>Précédent</span>
            </button>

            {/* Compteur Central */}
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 tracking-wide select-none">
                Page <span className="text-slate-950 dark:text-white font-bold">{current}</span>
                {totalPages > 1 && ` / ${totalPages}`}
            </span>

            {/* Suivant */}
            <button
                disabled={isLastPage}
                onClick={() => onPageChange(current + 1)}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white disabled:opacity-30 disabled:hover:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed group"
                aria-label="Page suivante"
            >
                <span>Suivant</span>
                <HiOutlineArrowNarrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
        </div>
    );
}