import 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Pagination({ current, onPageChange }) {
    return (
        <div className="w-full flex items-center justify-center gap-2 pt-6 border-t border-slate-100">
            <button
                disabled={current === 1}
                onClick={() => onPageChange(current - 1)}
                className="w-8 h-8 rounded-xl border border-slate-100 flex items-center justify-center text-slate-600 hover:border-slate-300 disabled:opacity-40 transition-all bg-white"
            >
                <HiChevronLeft size={16} />
            </button>

            <span className="text-xs font-black text-slate-800 uppercase px-3">
                Page {current} sur 5
            </span>

            <button
                onClick={() => onPageChange(current + 1)}
                className="w-8 h-8 rounded-xl border border-slate-100 flex items-center justify-center text-slate-600 hover:border-slate-300 transition-all bg-white"
            >
                <HiChevronRight size={16} />
            </button>
        </div>
    );
}