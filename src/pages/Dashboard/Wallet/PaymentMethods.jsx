import React, { useState } from 'react';
import { HiOutlinePlus, HiOutlineTrash, HiOutlineCheck } from 'react-icons/hi';

export default function PaymentMethods() {
    const [methods, setMethods] = useState([
        { id: 1, name: 'Wave Senegal', number: '+221 77 *** ** 89', isDefault: true, type: 'Mobile Money' },
        { id: 2, name: 'CBAO Groupe Attijariwafa Bank', number: 'SN012 ************ 45', isDefault: false, type: 'RIB Bancaire' }
    ]);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                    <h2 className="text-sm font-black uppercase text-white">Comptes de paiement enregistrés</h2>
                    <p className="text-[11px] text-slate-400 font-medium">Définissez vos canaux de réception de fonds préférés.</p>
                </div>
                <button
                    onClick={() => alert('Formulaire d’ajout de compte')}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                >
                    <HiOutlinePlus size={16} /> Ajouter
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {methods.map((m) => (
                    <div key={m.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 relative">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-[10px] font-black uppercase text-slate-500">{m.type}</span>
                                <h3 className="text-sm font-bold text-white uppercase">{m.name}</h3>
                            </div>
                            {m.isDefault && (
                                <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-full text-[9px] font-black uppercase flex items-center gap-1">
                                    <HiOutlineCheck size={12} /> Par défaut
                                </span>
                            )}
                        </div>

                        <p className="text-xs font-mono font-bold text-slate-300">{m.number}</p>

                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-900">
                            <button className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg transition-colors">
                                <HiOutlineTrash size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}