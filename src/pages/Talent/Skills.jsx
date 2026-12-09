
export default function Skills({ skills = [] }) {
    const list = skills.length > 0 ? skills : ["Direction de tournage", "Montage DaVinci", "Scénarisation", "Production exécutive", "Gestion de budget"];

    return (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Compétences & Expertise</h3>
            <div className="flex flex-wrap gap-2">
                {list.map((s, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold tracking-wide">
                        {s}
                    </span>
                ))}
            </div>
        </div>
    );
}