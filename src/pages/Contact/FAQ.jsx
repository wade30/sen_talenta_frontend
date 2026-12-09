// FAQ.jsx
import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

function FAQ({ items = [] }) {
    const [openIdx, setOpenIdx] = useState(null);

    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white">Foire Aux Questions</h2>
                <p className="text-xs text-slate-400 font-medium">Réponses rapides aux interrogations courantes</p>
            </div>

            <div className="space-y-3">
                {items.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <button
                            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                            className="w-full p-4 text-left flex justify-between items-center text-xs font-bold text-white"
                        >
                            <span>{item.q}</span>
                            <HiChevronDown className={`transition-transform ${openIdx === idx ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} size={18} />
                        </button>
                        {openIdx === idx && (
                            <div className="px-4 pb-4 text-xs text-slate-400 font-medium leading-relaxed border-t border-slate-800 pt-3">
                                {item.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FAQ ;