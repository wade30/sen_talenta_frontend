// Organizations.jsx
import {  } from 'react-icons/hi2';

function Organizations({ list = [] }) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white">Organisations & Incubateurs</h2>
                <p className="text-xs text-slate-400 font-medium">Les structures qui accompagnent le développement des projets</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {list.map((org) => (
                    <div key={org.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
                        <div className="space-y-1">
                            <span className="text-[11px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md">
                                {org.type}
                            </span>
                            <h3 className="text-sm font-bold text-white pt-1">{org.name}</h3>
                            <p className="text-xs text-slate-400">{org.location}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-lg font-bold text-white">{org.projects}</span>
                            <p className="text-[11px] text-slate-500 font-bold ">Projets soutenu(s)</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Organizations;