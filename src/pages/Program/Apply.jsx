
export default function Apply() {
    return (
        <section id="apply" className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 space-y-6">
            <div className="space-y-2">
                <span className="text-[11px] font-bold text-amber-500 tracking-wide">Rejoindre la promotion</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Postuler au Programme</h2>
                <p className="text-xs text-slate-400">Remplissez le formulaire ci-dessous. Notre équipe examinera votre dossier sous 48h.</p>
            </div>

            <form className="space-y-4 max-w-xl">
                <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">Nom Complet</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs outline-none focus:border-amber-500 text-white" required />
                </div>
                <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">Email Professionnel</label>
                    <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs outline-none focus:border-amber-500 text-white" required />
                </div>
                <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">Lien vers votre portfolio / projet</label>
                    <input type="url" placeholder="https://" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs outline-none focus:border-amber-500 text-white" />
                </div>
                <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 rounded-xl text-xs transition-all">
                    Soumettre ma candidature
                </button>
            </form>
        </section>
    );
}