import React from 'react';
import Statistics from './Statistics';
import { HiOutlinePlus, HiOutlineEye, HiOutlinePencilAlt } from 'react-icons/hi';

export default function MyProjects({ onCreateNew, onViewDetails, onEdit }) {
    const mockProjects = [
        {
            id: 1,
            title: 'Symphonie du Sahel',
            category: 'Musique & Audiovisuel',
            status: 'En Financement',
            raised: '1.200.000 XOF',
            goal: '2.000.000 XOF',
            progress: 60
        },
        {
            id: 2,
            title: 'Court-métrage: Teranga 2026',
            category: 'Cinéma',
            status: 'Validé',
            raised: '3.500.000 XOF',
            goal: '3.500.000 XOF',
            progress: 100
        }
    ];

    return (
        <div className="space-y-6">
            <Statistics />

            <div className="flex items-center justify-between pt-4">
                <h2 className="text-sm font-black uppercase text-white">Liste des Projets</h2>
                <button
                    onClick={onCreateNew}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-amber-500/10"
                >
                    <HiOutlinePlus size={16} /> Créer un projet
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockProjects.map((p) => (
                    <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700 transition-all">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase">
                                    {p.category}
                                </span>
                                <h3 className="text-base font-black text-white mt-2 uppercase">{p.title}</h3>
                            </div>
                            <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                                {p.status}
                            </span>
                        </div>

                        {/* Barre de progression */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-bold text-slate-400">
                                <span>{p.raised}</span>
                                <span className="text-amber-500">{p.progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500" style={{ width: `${p.progress}%` }}></div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                            <button
                                onClick={() => onViewDetails(p.id)}
                                className="flex-1 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold py-2 rounded-xl border border-slate-800 flex items-center justify-center gap-1.5 transition-all"
                            >
                                <HiOutlineEye size={16} /> Aperçu
                            </button>
                            <button
                                onClick={() => onEdit(p.id)}
                                className="p-2 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-all"
                            >
                                <HiOutlinePencilAlt size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}