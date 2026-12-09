// Benefits.jsx
import { HiOutlineSparkles } from 'react-icons/hi';

function Benefits({ items = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineSparkles className="text-amber-500" size={20} /> Avantages accordés
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((benefit, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-xs font-bold text-slate-300">
                        <span className="text-amber-500 mr-2">•</span>{benefit}
                    </div>
                ))}
            </div>
        </section>
    );
}



export default Benefits;