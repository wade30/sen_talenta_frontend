import React from 'react';

export default function ProjectDetails({ projectId, onEdit }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                    <span className="text-[10px] font-black text-amber-500 uppercase">Musique & Audiovisuel</span>
                    <h2 className="text-xl font-black text-white uppercase mt-1">Symphonie du Sahel #{projectId}</h2>
                </div>
                <button
                    onClick={() => onEdit(projectId)}
                    className="bg-amber-500 text-slate-950 font-black text-xs uppercase px-4 py-2 rounded-xl"
                >
                    Modifier
                </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
                Ce projet musical vise à fusionner les instruments traditionnels d'Afrique de l'Ouest avec des sonorités électroniques modernes.
            </p>
        </div>
    );
}