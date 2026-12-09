// Eligibility.jsx
import { HiOutlineCheckCircle } from 'react-icons/hi';

function Eligibility({ list = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Critères d'Éligibilité</h2>
            <div className="space-y-3">
                {list.map((item, idx) => (
                    <div key={idx} className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex items-start gap-3">
                        <HiOutlineCheckCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                        <span className="text-xs text-slate-300 font-medium">{item}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Eligibility;