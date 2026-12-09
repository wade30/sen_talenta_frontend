import { HiOutlineClipboardCheck } from 'react-icons/hi';

export default function Requirements({ list = [] }) {
    return (
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineClipboardCheck className="text-amber-500" size={20} /> Critères d'Éligibilité
            </h2>
            <ul className="space-y-3">
                {list.map((req, index) => (
                    <li key={index} className="text-xs text-slate-300 font-medium flex items-start gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800/60">
                        <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-500 text-[11px] font-bold flex items-center justify-center shrink-0">
                            {index + 1}
                        </span>
                        {req}
                    </li>
                ))}
            </ul>
        </section>
    );
}