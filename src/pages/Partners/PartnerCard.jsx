import React from 'react';
import { HiOutlineLink, HiOutlineBuildingLibrary } from 'react-icons/hi2';

export default function PartnerCard({ partner }) {
    if (!partner) return null;

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between space-y-6 font-sans antialiased group">

            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    {/* Logo ou icône placeholder de l'organisation */}
                    <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shrink-0 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-center">
                        {partner.logo ? (
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        ) : (
                            <span className="text-lg font-black text-blue-600 dark:text-blue-400">
                                {partner.name?.charAt(0) || <HiOutlineBuildingLibrary size={20} />}
                            </span>
                        )}
                    </div>

                    {/* Infos principales */}
                    <div className="space-y-1.5 min-w-0">
                        {partner.type && (
                            <span className="inline-block text-[9px] font-black text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider truncate max-w-full">
                                {partner.type}
                            </span>
                        )}
                        <h3 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                            {partner.name}
                        </h3>
                    </div>
                </div>

                {/* Description de l'action / Contribution dans le réseau */}
                {partner.contribution && (
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-1">
                        <span className="block text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                            Dispositif & Impact
                        </span>
                        <p>{partner.contribution}</p>
                    </div>
                )}
            </div>

            {/* Redirection externe vérifiée */}
            {partner.website && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                    <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-[10px] font-black uppercase tracking-wider transition-colors duration-200 group/link"
                    >
                        <HiOutlineLink size={14} className="group-hover/link:rotate-45 transition-transform duration-200" />
                        <span>Visiter le portail officiel</span>
                    </a>
                </div>
            )}
        </div>
    );
}