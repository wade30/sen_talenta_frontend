
export default function Suggestions({ onSelectSuggestion }) {
    const popularTerms = ['Streaming', 'Droits d\'auteur', 'Dakar', 'Masterclass', 'Cinéma'];

    return (
        <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] font-bold text-slate-500 tracking-wide">Recherches populaires :</span>
            {popularTerms.map((term, idx) => (
                <button
                    key={idx}
                    onClick={() => onSelectSuggestion(term)}
                    className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 text-slate-400 hover:text-amber-500 px-3 py-1 rounded-xl text-[11px] font-bold transition-all"
                >
                    {term}
                </button>
            ))}
        </div>
    );
}