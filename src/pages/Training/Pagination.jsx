import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

/**
 * Pagination V3 : filet supérieur, compteur mono, boutons ronds bordés.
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
 } else if (currentPage <= 3) {
 pages.push(1, 2, 3, 4, '...', totalPages);
 } else if (currentPage >= totalPages - 2) {
 pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
 } else {
 pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
 }
 return pages;
 };

 return (
 <nav
 className="st-rule mt-10 flex flex-wrap items-center justify-between gap-4 pt-6"
 aria-label="Pagination"
 >
 <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
 Page {currentPage} sur {totalPages}
 </p>

 <div className="flex items-center gap-1.5">
 <button
 type="button"
 onClick={() => handlePageClick(currentPage - 1)}
 disabled={currentPage === 1}
 aria-label="Page précédente"
 className="grid size-9 place-items-center rounded-full border border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:opacity-40 disabled:hover:border-[var(--st-line)]"
 >
 <HiChevronLeft size={17} aria-hidden="true" />
 </button>

 {getPageNumbers().map((page, index) => {
 if (page === '...') {
 return (
 <span
 key={`ellipsis-${index}`}
 className="px-1 font-mono text-[11px] text-[var(--st-muted)] select-none"
 >
 …
 </span>
 );
 }

 const isActive = page === currentPage;
 return (
 <button
 key={page}
 type="button"
 onClick={() => handlePageClick(page)}
 aria-current={isActive ? 'page' : undefined}
 className={`grid size-9 place-items-center rounded-full border text-[12px] font-semibold transition-colors ${
 isActive
 ? 'border-[var(--st-forest)] bg-[var(--st-forest)] text-[var(--st-on-forest)]'
 : 'border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] hover:border-[var(--st-ink)]'
 }`}
 >
 {page}
 </button>
 );
 })}

 <button
 type="button"
 onClick={() => handlePageClick(currentPage + 1)}
 disabled={currentPage === totalPages}
 aria-label="Page suivante"
 className="grid size-9 place-items-center rounded-full border border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)] disabled:opacity-40 disabled:hover:border-[var(--st-line)]"
 >
 <HiChevronRight size={17} aria-hidden="true" />
 </button>
 </div>
 </nav>
 );
}
