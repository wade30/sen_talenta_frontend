
export default function Gallery() {
    return (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Galerie Photos</h3>
            <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-square rounded-xl bg-slate-100 dark:bg-slate-800" />
                ))}
            </div>
        </div>
    );
}