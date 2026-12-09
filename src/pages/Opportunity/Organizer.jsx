// Organizer.jsx
import { HiOutlineBuildingOffice } from 'react-icons/hi2';

function Organizer({ data }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide flex items-center gap-2">
                <HiOutlineBuildingOffice size={16} /> Organisé par
            </h3>
            <h4 className="text-sm font-bold text-white ">{data.name}</h4>
            <p className="text-xs text-slate-400">{data.description}</p>
        </div>
    );
}

export default Organizer;