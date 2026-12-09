// Speakers.jsx
import { HiOutlineUserGroup } from 'react-icons/hi';

function Speakers({ list = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineUserGroup className="text-amber-500" size={20} /> Intervenants & Keynotes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {list.map((speaker, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-2">
                        <div className="w-16 h-16 rounded-2xl bg-slate-800 mx-auto border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-lg">
                            {speaker.avatar}
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-white">{speaker.name}</h3>
                            <p className="text-[11px] text-amber-500 font-bold ">{speaker.role}</p>
                            <p className="text-[11px] text-slate-400">{speaker.company}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Speakers;