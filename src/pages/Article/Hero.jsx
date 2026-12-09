import { HiOutlineCalendar, HiOutlineClock, HiOutlineEye, HiOutlineUser } from 'react-icons/hi';

export default function Hero({ article }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-14">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {article.category}
                    </span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                    {article.title}
                </h1>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6 pt-2 text-xs font-bold text-slate-400 border-t border-slate-800/80">
                    <span className="flex items-center gap-1.5 text-white"><HiOutlineUser size={16} className="text-amber-500" /> {article.author.name}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineCalendar size={16} className="text-amber-500" /> {article.date}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineClock size={16} className="text-amber-500" /> {article.readTime}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineEye size={16} className="text-amber-500" /> {article.viewsCount} vues</span>
                </div>
            </div>
        </section>
    );
}