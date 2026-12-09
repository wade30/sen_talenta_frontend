import React from 'react';
import { HiOutlineCheckCircle , HiOutlineShieldCheck } from 'react-icons/hi2'; // ✅ Modifié pour hi2
import { HiOutlineDownload, HiOutlineUser } from "react-icons/hi";

export default function DonationDetails({ donationId }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Référence {donationId || 'DON-2026-0891'}</span>
                    <h2 className="text-xl font-black text-white uppercase mt-0.5">Détail du Financement</h2>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <HiOutlineCheckCircle size={14} /> Payé
                </span>
            </div>

            {/* Infos de la transaction */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-slate-500">Montant Transféré</p>
                    <p className="text-xl font-black text-amber-500 font-mono">500.000 XOF</p>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-slate-500">Moyen de Paiement</p>
                    <p className="text-xs font-bold text-white">Wave Senegal / Mobile Money</p>
                </div>
                <div className="space-y-1 pt-2">
                    <p className="text-[10px] font-black uppercase text-slate-500">Donateur / Mécène</p>
                    <p className="text-xs font-bold text-white flex items-center gap-1">
                        <HiOutlineUser size={14} className="text-amber-500" /> Fondation Cultural Africa
                    </p>
                </div>
                <div className="space-y-1 pt-2">
                    <p className="text-[10px] font-black uppercase text-slate-500">Projet Destinataire</p>
                    <p className="text-xs font-bold text-white">Symphonie du Sahel</p>
                </div>
            </div>

            {/* Note / Message accompagnateur */}
            <div className="space-y-2">
                <p className="text-[10px] font-black uppercase text-slate-400">Message de soutien</p>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 italic text-xs text-slate-300">
                    "Bravo pour votre initiative d'allier modernité et tradition dans la création musicale. La fondation est fière de soutenir votre projet."
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                    onClick={() => alert('Téléchargement du reçu en cours...')}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10"
                >
                    <HiOutlineDownload size={16} /> Télécharger le Reçu PDF
                </button>
                <div className="flex items-center justify-center gap-1.5 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-[10px] font-bold text-slate-400 uppercase">
                    <HiOutlineShieldCheck size={16} className="text-emerald-500" /> Transactions chiffrées & Sécurisées
                </div>
            </div>
        </div>
    );
}