import { HiOutlineCalendar, HiOutlineClock, HiOutlineLocationMarker } from 'react-icons/hi';

export default function Schedule({ startDate, duration, location }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide">Informations Pratiques</h3>
            <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <HiOutlineCalendar size={18} className="text-amber-500" />
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 ">Début du programme</p>
                        <p className="font-bold text-white">{startDate}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <HiOutlineClock size={18} className="text-amber-500" />
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 ">Durée</p>
                        <p className="font-bold text-white">{duration}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <HiOutlineLocationMarker size={18} className="text-amber-500" />
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 ">Lieu / Format</p>
                        <p className="font-bold text-white">{location}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}