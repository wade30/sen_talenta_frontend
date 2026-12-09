import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function Results({ results = [], query }) {
    return (
        <section className="space-y-6">
            <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                <span>
                    {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
                    {query && <span> pour "<span className="text-white">{query}</span>"</span>}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((item) => (
                    <div
                        key={item.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-all"
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-[11px] font-bold ">
                                <span className="text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                                    {item.typeLabel}
                                </span>
                                <span className="text-slate-500">{item.category}</span>
                            </div>

                            <h3 className="text-base font-bold text-white leading-snug">
                                {item.title}
                            </h3>

                            <p className="text-xs text-slate-400 line-clamp-2 font-medium leading-relaxed">
                                {item.description}
                            </p>
                        </div>

                        <div className="pt-3 border-t border-slate-800/80 flex justify-end">
                            <Link
                                to={item.link}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
                            >
                                Voir les détails <HiOutlineArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}