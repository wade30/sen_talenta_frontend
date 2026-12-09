import React from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Pagination({ current = 1, totalPages = 1, onPageChange }) {
    const isFirstPage = current <= 1;
    const isLastPage = current >= totalPages;

    return (
        <div className="w-full flex items-center justify-center gap-3 py-6">
            {/* Bouton Précédent */}
            <button
                disabled={isFirstPage}
                onClick={() => onPageChange(current - 1)}
                className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-slate-900 disabled:hover:text-slate-700 dark:disabled:hover:text-slate-300 disabled:hover:border-slate-200/80 dark:disabled:hover:border-slate-800 transition-all shadow-xs cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                aria-label="Page précédente"
            >
                <HiChevronLeft size={18} />
            </button>

            {/* Indicateur de page */}
            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-4 py-2 rounded-xl shadow-xs">
                Page {current} {totalPages > 1 && `sur ${totalPages}`}
            </span>

            {/* Bouton Suivant */}
            <button
                disabled={isLastPage}
                onClick={() => onPageChange(current + 1)}
                className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-slate-900 disabled:hover:text-slate-700 dark:disabled:hover:text-slate-300 disabled:hover:border-slate-200/80 dark:disabled:hover:border-slate-800 transition-all shadow-xs cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                aria-label="Page suivante"
            >
                <HiChevronRight size={18} />
            </button>
        </div>
    );
}