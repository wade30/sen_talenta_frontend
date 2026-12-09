import { HiOutlineUsers } from 'react-icons/hi';

export default function Hero({ stats }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-16 text-center">
            <div className="max-w-4xl mx-auto px-4 space-y-6">
                <span className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineUsers size={16} /> Écosystème & Réseau
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    La Communauté TALENTA
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
                    Connectez-vous avec des créateurs, producteurs, mentors et institutions qui façonnent l'avenir des industries culturelles et créatives.
                </p>

                {/* Compteurs Statistiques */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto">
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                        <p className="text-xl sm:text-2xl font-bold text-amber-500">{stats.membersCount}</p>
                        <p className="text-[11px] font-bold text-slate-400 ">Créateurs</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                        <p className="text-xl sm:text-2xl font-bold text-white">{stats.projectsCount}</p>
                        <p className="text-[11px] font-bold text-slate-400 ">Projets Soumis</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                        <p className="text-xl sm:text-2xl font-bold text-amber-500">{stats.mentorsCount}</p>
                        <p className="text-[11px] font-bold text-slate-400 ">Mentors</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                        <p className="text-xl sm:text-2xl font-bold text-emerald-400">{stats.fundingRaised}</p>
                        <p className="text-[11px] font-bold text-slate-400 ">Levés</p>
                    </div>
                </div>
            </div>
        </section>
    );
}