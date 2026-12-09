// Author.jsx

export function Author({ author }) {
    return (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-800 shrink-0 border border-amber-500/30 flex items-center justify-center font-bold text-amber-500 text-xl">
                {author.avatar}
            </div>
            <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-500">Rédigé par</span>
                <h3 className="text-sm font-bold text-white">{author.name}</h3>
                <p className="text-[11px] font-bold text-amber-500">{author.role}</p>
                <p className="text-xs text-slate-400 font-medium pt-1">{author.bio}</p>
            </div>
        </section>
    );
}



export default Author;