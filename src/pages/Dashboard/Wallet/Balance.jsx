import React from 'react';
import { HiOutlineCreditCard, HiOutlineArrowSmDown, HiOutlineClock } from 'react-icons/hi';

export default function Balance({ onRequestWithdraw }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Carte de Solde Principal */}
            <div className="md:col-span-2 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Solde Disponible</span>
                        <h2 className="text-3xl sm:text-4xl font-black text-amber-500 font-mono mt-1">
                            4.250.000 <span className="text-xl text-amber-500/60 font-sans">XOF</span>
                        </h2>
                    </div>
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl">
                        <HiOutlineCreditCard size={28} />
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                    <p className="text-[11px] text-slate-400 font-medium">
                        Dernier virement reçu le <strong className="text-white">28 Juillet 2026</strong>
                    </p>
                    <button
                        onClick={onRequestWithdraw}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-5 py-3 rounded-xl transition-all shadow-lg shadow-amber-500/10 shrink-0"
                    >
                        Demander un transfert
                    </button>
                </div>
            </div>

            {/* Cartes secondaires (En cours / En attente) */}
            <div className="space-y-4 flex flex-col justify-between">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-4 flex-1">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl shrink-0">
                        <HiOutlineClock size={22} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-500">En cours de traitement</p>
                        <h4 className="text-lg font-black text-white font-mono">150.000 XOF</h4>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex items-center gap-4 flex-1">
                    <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl shrink-0">
                        <HiOutlineArrowSmDown size={22} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-500">Total Retiré (Cumul)</p>
                        <h4 className="text-lg font-black text-white font-mono">12.800.000 XOF</h4>
                    </div>
                </div>
            </div>
        </div>
    );
}