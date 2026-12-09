
export function ContactPartner() {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique de soumission à implémenter
        alert('Demande de partenariat transmise avec succès !');
    };

    return (
        <section
            id="contact-partner"
            className="bg-gradient-to-r from-blue-600 via-blue-700 to-sky-600 rounded-2xl p-8 sm:p-12 text-white space-y-8 shadow-xl shadow-blue-500/10 font-sans antialiased relative overflow-hidden"
        >
            {/* Décoration d'arrière-plan */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-sky-400/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-2 text-center max-w-xl mx-auto relative z-10">
                <span className="text-[11px] font-bold text-sky-200 tracking-wide">
                    Formulaire d'Alliance
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Proposer une alliance
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-blue-100 leading-relaxed">
                    Vous représentez un fonds, une institution ou une entreprise tech ? Contactez notre pôle Partenariats.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-bold text-blue-100 block mb-1.5 tracking-wide">
                            Nom de la Structure
                        </label>
                        <input
                            type="text"
                            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5 text-xs font-semibold text-white placeholder-blue-200/60 outline-hidden focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all duration-200"
                            placeholder="Ex: Fondation Culture"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-bold text-blue-100 block mb-1.5 tracking-wide">
                            Type de Partenariat
                        </label>
                        <select className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5 text-xs font-semibold text-white outline-hidden focus:bg-white focus:text-slate-900 transition-all duration-200 cursor-pointer">
                            <option value="financial" className="text-slate-900 font-medium">Financier / Mécénat</option>
                            <option value="strategic" className="text-slate-900 font-medium">Stratégique & Co-création</option>
                            <option value="technical" className="text-slate-900 font-medium">Technique / Infrastructure</option>
                            <option value="institutional" className="text-slate-900 font-medium">Institutionnel</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="text-[11px] font-bold text-blue-100 block mb-1.5 tracking-wide">
                        E-mail Professionnel
                    </label>
                    <input
                        type="email"
                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5 text-xs font-semibold text-white placeholder-blue-200/60 outline-hidden focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all duration-200"
                        placeholder="contact@organisme.org"
                        required
                    />
                </div>

                <div>
                    <label className="text-[11px] font-bold text-blue-100 block mb-1.5 tracking-wide">
                        Message / Objectifs
                    </label>
                    <textarea
                        rows={3}
                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5 text-xs font-semibold text-white placeholder-blue-200/60 outline-hidden focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all duration-200 resize-none"
                        placeholder="Présentez brièvement vos intentions..."
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-4 rounded-2xl text-xs tracking-wide transition-all duration-200 shadow-lg shadow-slate-950/20 active:scale-95 cursor-pointer"
                >
                    Envoyer la demande
                </button>
            </form>
        </section>
    );
}

export default ContactPartner;