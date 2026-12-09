// RelatedArticles.jsx
import { Link } from 'react-router-dom';

function RelatedArticles({ list = [] }) {
    if (!list.length) return null;

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 tracking-wide">Sur le même sujet</h3>

            <div className="space-y-3">
                {list.map((item) => (
                    <div key={item.id} className="p-3 bg-slate-950 border border-slate-800/80 rounded-2xl space-y-1">
                        <span className="text-[11px] font-bold text-amber-500">{item.category}</span>
                        <h4 className="text-xs font-bold text-white hover:text-amber-500 transition-colors line-clamp-2">
                            <Link to={`/news/${item.id}`}>{item.title}</Link>
                        </h4>
                        <span className="text-[11px] text-slate-500 font-medium block">{item.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RelatedArticles;