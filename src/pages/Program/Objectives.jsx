import { HiOutlineCheckCircle } from 'react-icons/hi';

export default function Objectives({ items = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Objectifs Clés</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((item, index) => (
                    <div key={index} className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3">
                        <HiOutlineCheckCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                        <span className="text-xs text-slate-300 font-bold">{item}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}