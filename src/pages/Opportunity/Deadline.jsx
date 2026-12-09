// Deadline.jsx
import { HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi';

function Deadline({ date, amount }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide">Compte à Rebours</h3>
            <div className="space-y-3">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
                    <HiOutlineClock className="text-amber-500" size={20} />
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 ">Clôture des candidatures</p>
                        <p className="text-xs font-bold text-white">{date}</p>
                    </div>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
                    <HiOutlineCurrencyDollar className="text-emerald-400" size={20} />
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 ">Dotation / Valeur</p>
                        <p className="text-xs font-bold text-emerald-400">{amount}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Deadline;