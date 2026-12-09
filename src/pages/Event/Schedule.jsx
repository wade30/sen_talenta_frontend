// Schedule.jsx
import { HiOutlineClock } from 'react-icons/hi';

function Schedule({ items = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineClock className="text-amber-500" size={20} /> Programme de la Journée
            </h2>
            <div className="space-y-3">
                {items.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md">
                                {item.time}
                            </span>
                        </div>
                        <h3 className="text-xs font-bold text-white pt-1">{item.title}</h3>
                        <p className="text-xs text-slate-400">{item.detail}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}



export default Schedule;