import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineTag } from 'react-icons/hi';

export default function OpportunityCard({ opportunity, onSelect, isSelected = false }) {
    if (!opportunity) return null;

    return (
        <div
            className={`bg-white dark:bg-slate-900 border rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 space-y-5 group font-sans antialiased ${
                isSelected
                    ? 'border-blue-600 ring-2 ring-blue-600/20 dark:border-blue-500'
                    : 'border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50'
            }`}
        >
            <div className="space-y-3">
                {/* Badge Type & Date Limite */}
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider gap-2">
                    <span className="text-blue-600 dark:text-blue-400 bg-blue-500/10 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-500/20 truncate">
                        {opportunity.type}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 shrink-0">
                        <HiOutlineCalendar size={14} className="text-blue-600 dark:text-blue-400" />
                        <span>Limite: {opportunity.deadline}</span>
                    </span>
                </div>

                {/* Titre & Description */}
                <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                        {opportunity.title}
                    </h3>
                    {opportunity.organization && (
                        <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                            {opportunity.organization}
                        </p>
                    )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {opportunity.description}
                </p>

                {/* Tags Mots-clés (optionnel) */}
                {opportunity.tags && opportunity.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {opportunity.tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className="inline-flex items-center gap-1 text-[9px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-2 py-0.5 rounded-md"
                            >
                                <HiOutlineTag size={10} className="text-blue-500" />
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Financement, Localisation & CTA */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between text-xs font-bold gap-2">
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                        <HiOutlineCurrencyDollar size={16} />
                        <span>{opportunity.fundingAmount}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <HiOutlineLocationMarker size={16} className="text-slate-400" />
                        <span>{opportunity.location}</span>
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {onSelect ? (
                        <button
                            type="button"
                            onClick={onSelect}
                            className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs active:scale-95 cursor-pointer text-center ${
                                isSelected
                                    ? 'bg-blue-600 text-white border border-blue-600'
                                    : 'bg-slate-50 dark:bg-slate-950 hover:bg-blue-600 text-slate-900 dark:text-slate-100 hover:text-white border border-slate-200 dark:border-slate-800 hover:border-blue-600'
                            }`}
                        >
                            {isSelected ? 'Masquer le volet' : 'Voir les détails & Postuler'}
                        </button>
                    ) : (
                        <Link
                            to={`/opportunities/${opportunity.id}`}
                            className="block text-center flex-1 py-3.5 bg-slate-50 dark:bg-slate-950 hover:bg-blue-600 text-slate-900 dark:text-slate-100 hover:text-white border border-slate-200 dark:border-slate-800 hover:border-blue-600 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs active:scale-95 cursor-pointer"
                        >
                            Voir les détails & Postuler
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}