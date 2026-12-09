import { HiOutlineBriefcase, HiOutlineCalendar, HiOutlineLocationMarker } from 'react-icons/hi';

function Hero({ opportunity }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {opportunity.category}
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {opportunity.type}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    {opportunity.title}
                </h1>

                <div className="flex flex-wrap gap-6 pt-2 text-xs font-bold text-slate-300">
                    <span className="flex items-center gap-2"><HiOutlineBriefcase size={16} className="text-amber-500" /> Montant: {opportunity.amount}</span>
                    <span className="flex items-center gap-2"><HiOutlineCalendar size={16} className="text-amber-500" /> Date limite: {opportunity.deadline}</span>
                    <span className="flex items-center gap-2"><HiOutlineLocationMarker size={16} className="text-amber-500" /> {opportunity.location}</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;