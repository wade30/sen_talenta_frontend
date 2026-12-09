import React, { useState } from 'react';
import { HiOutlineShieldCheck } from 'react-icons/hi';

export default function Withdraw({ onSuccess }) {
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState('wave');

    const handleWithdraw = (e) => {
        e.preventDefault();
        alert(`Demande de retrait de ${amount} XOF via ${method.toUpperCase()} enregistrée !`);
        onSuccess();
    };

    return (
        <form onSubmit={handleWithdraw} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 max-w-xl mx-auto">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Effectuer un transfert de solde</h2>
                <p className="text-[11px] text-slate-400 font-medium">Les fonds seront envoyés directement sur votre compte sélectionné.</p>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-300">Montant du Retrait (XOF)</label>
                <input
                    type="number"
                    required
                    min="1000"
                    max="4250000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Ex: 500000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-sm text-white font-mono outline-none focus:border-amber-500"
                />
                <p className="text-[10px] text-slate-500 font-mono">Solde disponible : 4.250.000 XOF</p>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-300">Destination des Fonds</label>
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { id: 'wave', label: 'Wave Digital', fee: '0%' },
                        { id: 'om', label: 'Orange Money', fee: '1%' },
                        { id: 'bank', label: 'Virement Bancaire', fee: '0.5%' },
                        { id: 'free', label: 'Free Money', fee: '1%' },
                    ].map((m) => (
                        <button
                            type="button"
                            key={m.id}
                            onClick={() => setMethod(m.id)}
                            className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                                method === m.id
                                    ? 'bg-amber-500/10 border-amber-500 text-white'
                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                        >
                            <span className="text-xs font-black uppercase">{m.label}</span>
                            <span className="text-[10px] font-mono text-slate-500 mt-1">Frais: {m.fee}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-center gap-3 text-slate-400">
                <HiOutlineShieldCheck size={20} className="text-emerald-500 shrink-0" />
                <p className="text-[10px] font-medium leading-relaxed">
                    Traitement sous 12h à 24h ouvrées. Vérifiez que votre numéro ou compte bancaire est correctement renseigné.
                </p>
            </div>

            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase py-3.5 rounded-xl shadow-lg shadow-amber-500/10">
                Confirmer la demande de transfert
            </button>
        </form>
    );
}