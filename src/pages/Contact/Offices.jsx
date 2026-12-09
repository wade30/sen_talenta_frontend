// Offices.jsx
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';

export function Offices({ list = [] }) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <HiOutlineBuildingOffice2 className="text-amber-500" size={24} /> Nos Bureaux & Hubs
                </h2>
                <p className="text-xs text-slate-400 font-medium">Nos implantations physiques en Afrique de l'Ouest</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {list.map((office) => (
                    <div key={office.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-[11px] font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                                {office.tag}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-white">{office.city}, {office.country}</h3>
                        <p className="text-xs text-slate-400 font-medium">{office.address}</p>
                        <p className="text-xs font-mono text-slate-300 font-bold">{office.phone}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Offices;