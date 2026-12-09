import { useState } from 'react';

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="space-y-1">
                <span className="text-[11px] font-bold text-amber-500 tracking-wide">Formulaire de contact</span>
                <h2 className="text-xl font-bold text-white">Envoyez-nous un message</h2>
            </div>

            {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-2">
                    <h3 className="text-sm font-bold text-emerald-400">Message envoyé avec succès !</h3>
                    <p className="text-xs text-slate-300 font-medium">Notre équipe vous recontactera dans les plus brefs délais.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">Nom complet</label>
                            <input
                                type="text"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                                placeholder="Ex: Awa Ndiaye"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">Adresse E-mail</label>
                            <input
                                type="email"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                                placeholder="awa@exemple.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">Téléphone (Optionnel)</label>
                            <input
                                type="tel"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 transition-colors"
                                placeholder="+221 77 000 00 00"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] font-bold text-slate-400 block mb-1">Sujet de la demande</label>
                            <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 transition-colors cursor-pointer">
                                <option value="general">Information Générale</option>
                                <option value="courses">Formations & Cours</option>
                                <option value="partnership">Partenariat & Mécénat</option>
                                <option value="support">Support Technique</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Votre Message</label>
                        <textarea
                            rows={5}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-white outline-none focus:border-amber-500 transition-colors resize-none"
                            placeholder="Détaillez votre demande ici..."
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs transition-all shadow-lg shadow-amber-500/10"
                    >
                        Envoyer le message
                    </button>
                </form>
            )}
        </div>
    );
}