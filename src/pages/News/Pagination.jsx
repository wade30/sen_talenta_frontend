import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-between pt-8 border-t border-slate-800/80">
            <div className="text-[11px] font-bold text-slate-400 hidden sm:block">
                Page <span className="text-white font-bold">{currentPage}</span> sur <span className="text-white font-bold">{totalPages}</span>
            </div>
            <div className="flex items-center gap-2 mx-auto sm:mx-0">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition-all"
                >
                    <HiChevronLeft size={18} />
                </button>
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition-all"
                >
                    <HiChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}