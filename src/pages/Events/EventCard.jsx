// EventCard.jsx
import { Link } from 'react-router-dom';
import { HiOutlineCalendar, HiOutlineClock, HiOutlineLocationMarker } from 'react-icons/hi';

export default function EventCard({ event }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all space-y-5">
            <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-bold ">
                    <span className="text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                        {event.category}
                    </span>
                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md">
                        {event.price}
                    </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{event.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{event.description}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300 font-bold">
                    <span className="flex items-center gap-1.5"><HiOutlineCalendar size={15} className="text-amber-500" /> {event.date}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineClock size={15} className="text-amber-500" /> {event.time}</span>
                    <span className="flex items-center gap-1.5 sm:col-span-2 text-slate-400"><HiOutlineLocationMarker size={15} className="text-amber-500" /> {event.location}</span>
                </div>

                <Link
                    to={`/event/${event.id}`}
                    className="block text-center w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-all"
                >
                    Réserver une place
                </Link>
            </div>
        </div>
    );
}