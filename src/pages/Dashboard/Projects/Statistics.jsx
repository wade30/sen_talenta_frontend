import React from 'react';
import { HiOutlineFolder, HiOutlineCurrencyDollar, HiOutlineUsers, HiOutlineBadgeCheck } from 'react-icons/hi';

export default function Statistics() {
    const stats = [
        { label: 'Projets Soumis', val: '6', icon: HiOutlineFolder, color: 'text-amber-500 bg-amber-500/10' },
        { label: 'Financement Reçu', val: '4.500.000 XOF', icon: HiOutlineCurrencyDollar, color: 'text-emerald-500 bg-emerald-500/10' },
        { label: 'Soutiens / Mécènes', val: '84', icon: HiOutlineUsers, color: 'text-blue-500 bg-blue-500/10' },
        { label: 'Taux de Validation', val: '80%', icon: HiOutlineBadgeCheck, color: 'text-purple-500 bg-purple-500/10' },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((item, idx) => {
                const Icon = item.icon;
                return (
                    <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${item.color}`}>
                            <Icon size={22} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-slate-500">{item.label}</p>
                            <h4 className="text-lg font-black text-white">{item.val}</h4>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}