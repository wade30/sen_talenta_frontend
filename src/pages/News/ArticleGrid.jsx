import { Link } from 'react-router-dom';
import { HiOutlineClock, HiOutlineUser } from 'react-icons/hi';

export default function ArticleGrid({ articles = [] }) {
    if (!articles.length) {
        return (
            <div className="text-center py-12 text-slate-500 text-xs font-bold ">
                Aucun article trouvé pour cette catégorie.
            </div>
        );
    }

    return (
        <section className="space-y-6">
            <h2 className="text-xs font-bold text-slate-500 tracking-wide">Récent</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                    <div
                        key={article.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-all"
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-[11px] font-bold ">
                                <span className="text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                                    {article.category}
                                </span>
                                <span className="text-slate-500">{article.date}</span>
                            </div>

                            <h3 className="text-sm font-bold text-white leading-snug hover:text-amber-500 transition-colors">
                                <Link to={`/news/${article.id}`}>{article.title}</Link>
                            </h3>

                            <p className="text-xs text-slate-400 line-clamp-2 font-medium">
                                {article.excerpt}
                            </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 font-bold">
                            <span className="flex items-center gap-1"><HiOutlineUser size={12} className="text-amber-500" /> {article.author}</span>
                            <span className="flex items-center gap-1"><HiOutlineClock size={12} className="text-amber-500" /> {article.readTime}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}