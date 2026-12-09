import { HiOutlineSearch } from 'react-icons/hi';

export default function EmptyState({ query, onReset }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <HiOutlineSearch size={28} />
            </div>

            <div className="space-y-1">
                <h3 className="text-base font-bold text-white">Aucun résultat trouvé</h3>
                <p className="text-xs text-slate-400 font-medium">
                    {query
                        ? `Aucun contenu ne correspond à votre recherche "${query}".`
                        : "Aucun élément ne correspond aux filtres actuellement sélectionnés."}
                </p>
            </div>

            <button
                onClick={onReset}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-xl transition-all"
            >
                Réinitialiser la recherche
            </button>
        </div>
    );
}