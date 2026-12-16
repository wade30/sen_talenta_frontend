
export default function Suggestions({ onSelectSuggestion }) {
    const popularTerms = [
        'Streaming',
        'Droits d\'auteur',
        'Dakar',
        'Masterclass',
        'Cinéma',
    ];

    return (
        <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="st-kicker mr-1 text-[#fbf6e9]/50">Populaire</span>
            {popularTerms.map((term) => (
                <button
                    key={term}
                    type="button"
                    onClick={() => onSelectSuggestion(term)}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#fbf6e9]/70 transition-colors hover:border-[var(--st-sun)]/60 hover:text-[var(--st-sun)]"
                >
                    {term}
                </button>
            ))}
        </div>
    );
}
