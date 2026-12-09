import React, { useState } from 'react';

export default function EditProject({ projectId, onSuccess }) {
    const [title, setTitle] = useState('Symphonie du Sahel');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Projet #${projectId} mis à jour.`);
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 max-w-xl mx-auto">
            <h2 className="text-sm font-black uppercase text-white border-b border-slate-800 pb-3">Modifier le projet #{projectId}</h2>
            <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-300">Titre du Projet</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                />
            </div>
            <button type="submit" className="w-full bg-amber-500 text-slate-950 font-black text-xs uppercase py-3 rounded-xl">
                Sauvegarder les modifications
            </button>
        </form>
    );
}