import { HiOutlineTrophy } from 'react-icons/hi2'; // ✅ Modifié pour hi2

export default function Awards() {
    return (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HiOutlineTrophy className="text-amber-500" size={18} /> Prix & Distinctions
            </h3>
            <div className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <p>🏆 <strong>Prix du Meilleur Court-Métrage</strong> - FESPACO 2023</p>
                <p>🏅 <strong>Label Sélection Officielle</strong> - Journées Cinématographiques de Carthage</p>
            </div>
        </div>
    );
}