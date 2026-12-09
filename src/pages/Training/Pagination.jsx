import React from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

/**
 * Composant de Pagination Réutilisable
 * @param {number} currentPage - Page courante
 * @param {number} totalPages - Nombre total de pages
 * @param {function} onPageChange - Callback de changement de page
 */
export default function Pagination({ currentPage = 1, totalPages = 1, onPageChange }) {
    if (totalPages <= 1) return null;

    const handlePageClick = (page) => {
        if (onPageChange && page !== currentPage && page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    // Génération dynamique avec gestion des ellipses (...)
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 3) {
                pages.push(1, 2, 3, 4, '...', totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
            }
        }
        return pages;
    };

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300 font-sans antialiased">
            {/* Indicateur de page */}
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Page <span className="text-slate-900 dark:text-white font-black">{currentPage}</span> sur{' '}
                <span className="text-slate-900 dark:text-white font-black">{totalPages}</span>
            </div>

            {/* Contrôles de navigation */}
            <div className="flex items-center gap-2">
                {/* Bouton Précédent */}
                <button
                    type="button"
                    onClick={() => handlePageClick(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Page précédente"
                    className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 dark:hover:border-blue-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-xs cursor-pointer active:scale-95"
                >
                    <HiChevronLeft size={18} />
                </button>

                {/* Numéros de page */}
                <div className="flex items-center gap-1.5">
                    {getPageNumbers().map((page, index) => {
                        if (page === '...') {
                            return (
                                <span
                                    key={`ellipsis-${index}`}
                                    className="px-2 text-xs font-black text-slate-400 dark:text-slate-600 select-none"
                                >
                                    ...
                                </span>
                            );
                        }

                        const isActive = page === currentPage;
                        return (
                            <button
                                key={page}
                                type="button"
                                onClick={() => handlePageClick(page)}
                                className={`w-9 h-9 rounded-2xl text-xs font-black transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center ${
                                    isActive
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40'
                                }`}
                            >
                                {page}
                            </button>
                        );
                    })}
                </div>

                {/* Bouton Suivant */}
                <button
                    type="button"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Page suivante"
                    className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 dark:hover:border-blue-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-xs cursor-pointer active:scale-95"
                >
                    <HiChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}