import React from 'react';
import { HiOutlineArrowDownLeft, HiOutlineArrowUpRight } from 'react-icons/hi2';

export default function Transactions() {
    const history = [
        { id: 'TX-9012', type: 'in', label: 'Don reçu : Fondation Cultural Africa', amount: '+500.000 XOF', date: '28 Juillet 2026', status: 'Complété' },
        { id: 'TX-8901', type: 'out', label: 'Retrait vers Wave Senegal', amount: '-1.000.000 XOF', date: '20 Juillet 2026', status: 'Complété' },
        { id: 'TX-8742', type: 'in', label: 'Bourse : Teranga 2026', amount: '+3.500.000 XOF', date: '10 Juillet 2026', status: 'Complété' },
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Dernières Transactions
            </h2>

            <div className="space-y-3">
                {history.map((tx) => (
                    <div key={tx.id} className="bg-slate-950 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className={`p-2.5 rounded-xl ${tx.type === 'in' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                {tx.type === 'in' ? <HiOutlineArrowDownLeft size={18} /> : <HiOutlineArrowUpRight size={18} />}
                            </div>
                            <div>
                                <p className="text-xs font-bold text-white uppercase">{tx.label}</p>
                                <span className="text-[10px] text-slate-500 font-mono">{tx.id} • {tx.date}</span>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className={`text-xs font-black font-mono ${tx.type === 'in' ? 'text-emerald-400' : 'text-slate-300'}`}>
                                {tx.amount}
                            </p>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">{tx.status}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}