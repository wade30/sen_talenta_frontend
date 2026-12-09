// Location.jsx
import { HiOutlineLocationMarker } from 'react-icons/hi';

function Location({ name, address, format }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide flex items-center gap-2">
                <HiOutlineLocationMarker size={16} /> Lieu & Format
            </h3>
            <div className="space-y-1">
                <p className="text-sm font-bold text-white ">{name}</p>
                <p className="text-xs text-slate-400">{address}</p>
                <span className="inline-block mt-2 text-[11px] font-bold bg-slate-950 text-slate-300 px-3 py-1 rounded-lg border border-slate-800">
                    Format: {format}
                </span>
            </div>
        </div>
    );
}

export default Location;