import  { useState } from 'react';

const DISCOVER_CATS = [
    { id: 'all', label: 'Tout explorer' },
    { id: 'musique', label: 'Musique' },
    { id: 'audiovisuel', label: 'Audiovisuel' },
    { id: 'mode', label: 'Mode & Design' },
    { id: 'arts', label: 'Arts Visuels' }
];

export default function Categories() {
    const [selectedCat, setSelectedCat] = useState('all');

    return (
        <div className="w-full flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none">
            {DISCOVER_CATS.map((cat) => {
                const isActive = selectedCat === cat.id;
                return (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCat(cat.id)}
                        className={`whitespace-nowrap px-4 py-2 text-[11px] font-black uppercase tracking-wider rounded-xl transition-all border ${
                            isActive
                                ? 'bg-blue-700 border-blue-700 text-white shadow-sm'
                                : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
                        }`}
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}