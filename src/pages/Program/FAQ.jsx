import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            q: "Le programme est-il 100% gratuit ?",
            a: "Oui, la plupart des programmes d'incubation TALENTA sont financés par nos partenaires et la communauté d'investisseurs."
        },
        {
            q: "Puis-je suivre la formation si je ne suis pas basé à Dakar ?",
            a: "Absolument. Un format hybride (distanciel et masterclass en streaming) est prévu pour la diaspora et la sous-région."
        }
    ];

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Foire aux Questions</h2>
            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full p-4 text-left flex justify-between items-center text-xs font-bold text-white"
                        >
                            <span>{faq.q}</span>
                            <HiChevronDown className={`transition-transform ${openIndex === index ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} size={18} />
                        </button>
                        {openIndex === index && (
                            <div className="px-4 pb-4 text-xs text-slate-400 font-medium leading-relaxed border-t border-slate-800/60 pt-3">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}