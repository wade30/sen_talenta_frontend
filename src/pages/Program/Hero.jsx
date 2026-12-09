import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';

export default function Hero({ program }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {program.category}
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {program.status}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    {program.title}
                </h1>
                <p className="text-slate-400 text-sm max-w-2xl font-medium">{program.subtitle}</p>

                <div className="flex flex-wrap gap-6 pt-4 text-xs font-bold text-slate-300">
                    <span className="flex items-center gap-2"><HiOutlineClock size={16} className="text-amber-500" /> {program.duration}</span>
                    <span className="flex items-center gap-2"><HiOutlineLocationMarker size={16} className="text-amber-500" /> {program.location}</span>
                    <span className="flex items-center gap-2"><HiOutlineCalendar size={16} className="text-amber-500" /> Début: {program.startDate}</span>
                </div>
            </div>
        </section>
    );
}