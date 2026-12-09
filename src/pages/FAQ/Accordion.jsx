import { useState } from 'react';
import { HiChevronDown, HiOutlineQuestionMarkCircle } from 'react-icons/hi';

export default function Accordion({ items = [], searchQuery }) {
    const [openId, setOpenId] = useState(null);

    const toggleOpen = (id) => {
        setOpenId(openId === id ? null : id);
    };

    if (!items.length) {
        return (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                    <HiOutlineQuestionMarkCircle size={24} />
                </div>
                <h3 className="text-sm font-bold text-white">Aucune question trouvée</h3>
                <p className="text-xs text-slate-400 font-medium">
                    {searchQuery ? `Aucun résultat pour "${searchQuery}".` : "Aucune question disponible dans cette catégorie."}
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                    <div
                        key={item.id}
                        className={`bg-slate-900 border rounded-2xl transition-all overflow-hidden ${
                            isOpen ? 'border-amber-500/50 bg-slate-900/90' : 'border-slate-800 hover:border-slate-700'
                        }`}
                    >
                        <button
                            onClick={() => toggleOpen(item.id)}
                            className="w-full p-5 text-left flex justify-between items-center gap-4 text-xs sm:text-sm font-bold text-white"
                        >
                            <span className="leading-snug">{item.question}</span>
                            <HiChevronDown
                                size={20}
                                className={`shrink-0 transition-transform duration-200 ${
                                    isOpen ? 'rotate-180 text-amber-500' : 'text-slate-500'
                                }`}
                            />
                        </button>
                        {isOpen && (
                            <div className="px-5 pb-5 text-xs text-slate-300 font-medium leading-relaxed border-t border-slate-800/80 pt-4">
                                {item.answer}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}