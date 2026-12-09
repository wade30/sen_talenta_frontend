import { HiOutlineArrowSmRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

export default function Projects() {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-slate-950 font-bold text-xs tracking-wide border-b border-slate-100 pb-3">
                Entreprises associées
            </h2>
            <div className="bg-slate-50/50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-200 rounded-xl overflow-hidden flex-shrink-0">
                        <img src="/img/photos/portfolio-1.jpg" alt="Projet" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded tracking-wide">Co-Fondateur</span>
                        <h4 className="text-slate-900 font-bold text-xs tracking-tight pt-1">Dakar Fashion Tech Hub</h4>
                    </div>
                </div>
                <Link to="/projects/1" className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all">
                    <HiOutlineArrowSmRight size={16} />
                </Link>
            </div>
        </div>
    );
}