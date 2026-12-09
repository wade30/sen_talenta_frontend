import { Link } from 'react-router-dom';
import { HiOutlineClock, HiOutlineUser } from 'react-icons/hi';

export default function FeaturedArticles({ articles = [] }) {
    if (!articles.length) return null;

    return (
        <section className="space-y-6">
            <h2 className="text-xs font-bold text-amber-500 tracking-wide">À la Une</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {articles.map((article) => (
                    <div
                        key={article.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-amber-500/40 transition-all"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-[11px] font-bold ">
                                <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full">
                                    {article.category}
                                </span>
                                <span className="text-slate-500">{article.date}</span>
                            </div>

                            <h3 className="text-xl font-bold text-white leading-snug hover:text-amber-500 transition-colors">
                                <Link to={`/news/${article.id}`}>{article.title}</Link>
                            </h3>

                            <p className="text-xs text-slate-400 font-medium leading-relaxed line-clamp-3">
                                {article.excerpt}
                            </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 font-bold">
                            <span className="flex items-center gap-1.5"><HiOutlineUser size={14} className="text-amber-500" /> {article.author}</span>
                            <span className="flex items-center gap-1.5"><HiOutlineClock size={14} className="text-amber-500" /> {article.readTime}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}