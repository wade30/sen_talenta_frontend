import { HiOutlineBookOpen } from 'react-icons/hi';

export default function Curriculum({ modules = [] }) {
    return (
        <section className="space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <HiOutlineBookOpen className="text-amber-500" size={20} /> Programme Pédagogique
            </h2>
            <div className="space-y-4">
                {modules.map((m, index) => (
                    <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-bold text-amber-500">{m.module}</span>
                            <h3 className="text-sm font-bold text-white ">{m.title}</h3>
                        </div>
                        <span className="text-xs font-bold text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                            {m.duration}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}