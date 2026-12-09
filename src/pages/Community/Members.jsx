// Members.jsx
import { HiOutlineLocationMarker } from 'react-icons/hi';

export function Members({ list = [] }) {
    return (
        <section className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-xl font-bold text-white">Membres à la une</h2>
                    <p className="text-xs text-slate-400 font-medium">Découvrez les talents créatifs actifs de la plateforme</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {list.map((m) => (
                    <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-amber-500/40 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-lg">
                                {m.avatar}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white ">{m.name}</h3>
                                <p className="text-xs text-amber-500 font-bold">{m.role}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 font-medium">
                            <span className="flex items-center gap-1"><HiOutlineLocationMarker size={14} className="text-amber-500" /> {m.location}</span>
                            <span className="bg-slate-950 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-800">{m.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}



export default Members;