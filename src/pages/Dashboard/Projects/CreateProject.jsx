import React, { useState } from 'react';

export default function CreateProject({ onSuccess }) {
    const [formData, setFormData] = useState({ title: '', category: 'Musique', budget: '', description: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Projet soumis avec succès !');
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-sm font-black uppercase text-white border-b border-slate-800 pb-3">Soumettre un nouveau projet</h2>

            <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-300">Titre du Projet</label>
                <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ex: Festival des Arts Numériques"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-300">Catégorie</label>
                    <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                    >
                        <option value="Musique">Musique</option>
                        <option value="Cinéma">Cinéma</option>
                        <option value="Arts Plastiques">Arts Plastiques</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-300">Budget Requis (XOF)</label>
                    <input
                        type="number"
                        required
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="Ex: 5000000"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-300">Description Détaillée</label>
                <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Présentez les objectifs, l'impact et la cible..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-amber-500"
                />
            </div>

            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase py-3.5 rounded-xl shadow-lg shadow-amber-500/10">
                Publier le Projet
            </button>
        </form>
    );
}