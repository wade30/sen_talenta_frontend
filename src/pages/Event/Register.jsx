// Register.jsx

function Register({ event }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-500">Tarif du pass</span>
                <div className="text-2xl font-bold text-emerald-400 ">{event.price}</div>
            </div>

            <form className="space-y-3">
                <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">Nom complet</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500" required />
                </div>
                <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">Adresse e-mail</label>
                    <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500" required />
                </div>
                <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 rounded-xl text-xs transition-all shadow-lg shadow-amber-500/10">
                    Réserver mon pass
                </button>
            </form>
        </div>
    );
}

export default Register;