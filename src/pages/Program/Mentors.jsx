import { HiOutlineUserGroup } from 'react-icons/hi';

export default function Mentors({ mentors = [] }) {
    return (
        <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <HiOutlineUserGroup className="text-amber-500" size={22} /> Mentors & Intervenants
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {mentors.map((mentor, index) => (
                    <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-3">
                        <div className="w-20 h-20 rounded-2xl bg-slate-800 mx-auto overflow-hidden border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-xl">
                            {mentor.name ? mentor.name.charAt(0) : 'M'}
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white">{mentor.name}</h3>
                            <p className="text-[11px] text-amber-500 font-bold ">{mentor.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}