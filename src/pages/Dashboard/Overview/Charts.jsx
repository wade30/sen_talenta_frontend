import React from 'react';

export default function Charts() {
    // Représentation visuelle simulée pour l'évolution des contributions
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'];
    const values = [40, 65, 30, 85, 50, 95, 75];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                    <h2 className="text-sm font-black uppercase text-white">Évolution des Fonds Recueillis</h2>
                    <p className="text-[11px] text-slate-400 font-medium">Vue synthétique sur le semestre en cours</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Campagnes 2026</span>
                </div>
            </div>

            {/* Graphique simulé en barres responsive */}
            <div className="h-48 flex items-end justify-between gap-2 sm:gap-6 pt-6 px-2">
                {values.map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full max-w-[36px] bg-slate-950 rounded-xl h-full flex items-end p-1">
                            <div
                                style={{ height: `${val}%` }}
                                className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-lg transition-all duration-500 hover:brightness-125"
                            ></div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{months[idx]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}