import 'react';
import { HiOutlineDocumentCheck, HiOutlineCheckCircle } from 'react-icons/hi2'; // ✅ Modifié pour hi2
import { HiOutlineUpload } from "react-icons/hi";

export default function Documents() {
    const documentsList = [
        {
            name: "Pièce d'identité (CNI / Passeport)",
            status: 'Vérifié',
            date: '12 Janvier 2026',
            verified: true
        },
        {
            name: 'Portfolio / Book créatif (PDF)',
            status: 'En attente de révision',
            date: '02 Février 2026',
            verified: false
        }
    ];

    return (
        <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Vérification KYC & Documents</h2>
                <p className="text-[11px] text-slate-400 font-medium">Fournissez vos documents officiels pour éligibilité aux bourses.</p>
            </div>

            {/* Liste des documents existants */}
            <div className="space-y-3">
                {documentsList.map((doc, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className={`p-2.5 rounded-xl ${doc.verified ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                <HiOutlineDocumentCheck size={20} />
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-white uppercase">{doc.name}</h3>
                                <p className="text-[10px] text-slate-500 font-mono">Déposé le : {doc.date}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            {doc.verified ? (
                                <span className="flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                                    <HiOutlineCheckCircle size={14} /> Vérifié
                                </span>
                            ) : (
                                <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                                    En cours
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Zone de Téléversement */}
            <div className="border-2 border-dashed border-slate-800 rounded-2xl p-6 text-center space-y-3 hover:border-amber-500/50 transition-all cursor-pointer bg-slate-950/40">
                <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-500 mx-auto">
                    <HiOutlineUpload size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold text-white uppercase">Téléverser un nouveau document</p>
                    <p className="text-[10px] text-slate-500 font-medium">Glissez-déposez ou cliquez pour parcourir (PDF, PNG, JPG - Max 10Mo)</p>
                </div>
            </div>
        </div>
    );
}