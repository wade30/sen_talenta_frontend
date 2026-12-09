// Instructor.jsx
import { HiOutlineUser } from 'react-icons/hi';

function Instructor({ data }) {
    return (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineUser className="text-amber-500" size={20} /> Formateur
            </h2>
            <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 shrink-0 border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-xl">
                    {data.name.charAt(0)}
                </div>
                <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">{data.name}</h3>
                    <p className="text-[11px] font-bold text-amber-500">{data.role}</p>
                    <p className="text-xs text-slate-400 font-medium pt-1">{data.bio}</p>
                </div>
            </div>
        </section>
    );
}


export default Instructor;