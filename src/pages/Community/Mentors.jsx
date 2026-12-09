// Mentors.jsx
import { HiOutlineAcademicCap } from 'react-icons/hi';

export function Mentors({ list = [] }) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <HiOutlineAcademicCap className="text-amber-500" size={24} /> Nos Mentors & Experts
                </h2>
                <p className="text-xs text-slate-400 font-medium">Accompagnement personnalisé par des professionnels chevronnés</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {list.map((mentor) => (
                    <div key={mentor.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-800 shrink-0 border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-xl">
                            {mentor.avatar}
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-sm font-bold text-white ">{mentor.name}</h3>
                            <p className="text-xs text-amber-500 font-bold">{mentor.specialty}</p>
                            <p className="text-[11px] text-slate-400">{mentor.experience}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}


export default Mentors;