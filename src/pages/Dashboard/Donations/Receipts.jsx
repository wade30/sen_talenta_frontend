import React from 'react';
import { HiOutlineDocumentDownload, HiOutlineShieldCheck } from 'react-icons/hi';

export default function Receipts() {
    const receiptsList = [
        {
            id: 'REC-2026-001',
            period: 'Deuxième Trimestre 2026',
            totalAmount: '650.000 XOF',
            issueDate: '01 Juillet 2026'
        },
        {
            id: 'REC-2026-002',
            period: 'Premier Trimestre 2026',
            totalAmount: '200.000 XOF',
            issueDate: '01 Avril 2026'
        }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Attestations & Reçus Récapitulatifs</h2>
                <p className="text-[11px] text-slate-400 font-medium">Téléchargez vos attestations officielles pour déclarations et comptabilité.</p>
            </div>

            <div className="space-y-4">
                {receiptsList.map((rec) => (
                    <div key={rec.id} className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-slate-700 transition-all">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                                <HiOutlineDocumentDownload size={22} />
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-white uppercase">{rec.period} ({rec.id})</h3>
                                <p className="text-[10px] text-slate-500 font-mono">Généré le : {rec.issueDate} • Total : {rec.totalAmount}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => alert(`Téléchargement de l'attestation ${rec.id}`)}
                            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-500 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all shrink-0 flex items-center gap-2"
                        >
                            <HiOutlineDocumentDownload size={16} /> PDF
                        </button>
                    </div>
                ))}
            </div>

            <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-4 flex items-center gap-3 text-slate-400 text-xs">
                <HiOutlineShieldCheck size={20} className="text-amber-500 shrink-0" />
                <p className="text-[11px] font-medium">
                    Tous les reçus édités par la plateforme TALENTA sont certifiés et conformes aux normes fiscales en vigueur.
                </p>
            </div>
        </div>
    );
}