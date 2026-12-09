import { HiOutlineCalendar, HiOutlineClock, HiOutlineLocationMarker,  } from 'react-icons/hi';

function Hero({ event }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {event.category}
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {event.price}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    {event.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-slate-300">
                    <span className="flex items-center gap-1.5"><HiOutlineCalendar size={16} className="text-amber-500" /> {event.date}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineClock size={16} className="text-amber-500" /> {event.time}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineLocationMarker size={16} className="text-amber-500" /> {event.locationName}</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;