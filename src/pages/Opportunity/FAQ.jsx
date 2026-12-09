// FAQ.jsx
import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

function FAQ({ items = [] }) {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Questions Fréquentes</h2>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full p-4 text-left flex justify-between items-center text-xs font-bold text-white"
                        >
                            <span>{item.q}</span>
                            <HiChevronDown className={`transition-transform ${openIndex === index ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} size={18} />
                        </button>
                        {openIndex === index && (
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


export default FAQ;