import React, { useState } from 'react';
import { HiOutlineShieldCheck, HiOutlineUsers, HiOutlineClock, HiOutlineHeart } from 'react-icons/hi';

export default function Campaign({ project }) {
    // Calculs et valeurs dynamiques
    const raisedAmount = project?.raisedAmount ?? 7500000;
    const targetAmount = project?.targetAmount ?? 10000000;
    const percentage = Math.min(Math.round((raisedAmount / targetAmount) * 100), 100);

    const raisedText = project?.raisedText || `${raisedAmount.toLocaleString()} FCFA`;
    const targetText = project?.targetText || `${targetAmount.toLocaleString()} FCFA`;
    const contributorsCount = project?.contributorsCount ?? 124;
    const daysLeft = project?.daysLeft ?? 18;

    const [customAmount, setCustomAmount] = useState('');

    const handleInvest = (e) => {
        e.preventDefault();
        alert(`Merci pour votre soutien de ${customAmount || 'votre choix'} au projet "${project?.title || 'Culturel'}" !`);
    };

    return (
        /* Retrait de 'sticky top-6' pour laisser le parent gérer le défilement */
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6 transition-colors duration-300">
            {/* Tag & En-tête */}
            <div className="space-y-1.5">
                <span className="inline-block text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    Financement Participatif
                </span>
                <h3 className="text-slate-900 dark:text-white font-black text-lg uppercase tracking-tight pt-1">
                    Soutenir ce Projet
                </h3>
            </div>

            {/* Statistiques Financières */}
            <div className="space-y-3 bg-slate-50/60 dark:bg-slate-950/50 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/80">
                <div className="flex justify-between items-baseline">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {raisedText}
                    </span>
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                        sur {targetText}
                    </span>
                </div>

                {/* Barre de progression */}
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-600 to-sky-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

                {/* Statistiques clés */}
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                        <HiOutlineUsers size={14} className="text-blue-600 dark:text-blue-400" />
                        {contributorsCount} Contributeurs
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <HiOutlineClock size={14} className="text-blue-600 dark:text-blue-400" />
                        {daysLeft} jours restants
                    </span>
                </div>
            </div>

            {/* Formulaire & Action de Don */}
            <form onSubmit={handleInvest} className="space-y-3">
                <div className="relative">
                    <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Montant libre (ex: 10 000 FCFA)"
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3.5 py-3 text-xs font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-hidden focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-wider text-xs py-3.5 rounded-xl shadow-md shadow-blue-600/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                    <HiOutlineHeart size={16} />
                    <span>Investir dans le projet</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500 text-[9px] font-bold uppercase tracking-widest text-center pt-1">
                    <HiOutlineShieldCheck size={14} className="text-emerald-500 shrink-0" />
                    <span>Flux financiers traçables via NAATANGUE IN</span>
                </div>
            </form>
        </div>
    );
}