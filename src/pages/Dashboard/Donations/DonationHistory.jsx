import React from 'react';
import { HiOutlineReceiptTax, HiOutlineEye, HiOutlineDownload, HiOutlineCurrencyDollar } from 'react-icons/hi';

export default function DonationHistory({ onViewDetails }) {
    const donations = [
        {
            id: 'DON-2026-0891',
            donor: 'Fondation Cultural Africa',
            project: 'Symphonie du Sahel',
            amount: '500.000 XOF',
            date: '28 Juillet 2026',
            paymentMethod: 'Wave / Mobile Money',
            status: 'Complété'
        },
        {
            id: 'DON-2026-0744',
            donor: 'Anonyme',
            project: 'Teranga 2026',
            amount: '150.000 XOF',
            date: '15 Juillet 2026',
            paymentMethod: 'Carte Bancaire',
            status: 'Complété'
        },
        {
            id: 'DON-2026-0612',
            donor: 'Moussa Ndiaye',
            project: 'Symphonie du Sahel',
            amount: '50.000 XOF',
            date: '02 Juin 2026',
            paymentMethod: 'Orange Money',
            status: 'Complété'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Sommaire Rapide */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                        <HiOutlineCurrencyDollar size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-500">Total Perçu</p>
                        <h4 className="text-xl font-black text-white">700.000 XOF</h4>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
                    <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                        <HiOutlineReceiptTax size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-500">Nombre de Dons</p>
                        <h4 className="text-xl font-black text-white">3 Contributions</h4>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                        <HiOutlineDownload size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-500">Dernier Don</p>
                        <h4 className="text-xl font-black text-white">28 Juillet 2026</h4>
                    </div>
                </div>
            </div>

            {/* Liste des dons */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Transactions de Soutien
                </h2>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                        <tr className="border-b border-slate-800 text-[10px] font-black uppercase text-slate-500">
                            <th className="pb-3 px-2">ID & Date</th>
                            <th className="pb-3 px-2">Mécène / Donateur</th>
                            <th className="pb-3 px-2">Projet</th>
                            <th className="pb-3 px-2">Montant</th>
                            <th className="pb-3 px-2 text-right">Action</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-xs">
                        {donations.map((d) => (
                            <tr key={d.id} className="hover:bg-slate-950/50 transition-colors">
                                <td className="py-4 px-2">
                                    <p className="font-bold text-white font-mono">{d.id}</p>
                                    <p className="text-[10px] text-slate-500">{d.date}</p>
                                </td>
                                <td className="py-4 px-2 font-bold text-slate-300">{d.donor}</td>
                                <td className="py-4 px-2 font-medium text-amber-500">{d.project}</td>
                                <td className="py-4 px-2 font-black text-emerald-400 font-mono">{d.amount}</td>
                                <td className="py-4 px-2 text-right">
                                    <button
                                        onClick={() => onViewDetails(d.id)}
                                        className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase transition-all inline-flex items-center gap-1"
                                    >
                                        <HiOutlineEye size={14} /> Voir
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}