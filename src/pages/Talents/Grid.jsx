import { Link } from 'react-router-dom';
import EmptyState from "../Search/EmptyState.jsx";


export default function Grid({ talents = [], onReset }) {
    if (talents.length === 0) {
        return <EmptyState onReset={onReset} />;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {talents.map((t, idx) => {
                const talentId = t.id || String(idx);
                const name = t.name || t.title || "Talent Anonyme";
                const role = t.role || t.promoter || "Créatif ICC";
                const initial = name.charAt(0).toUpperCase();

                return (
                    <div
                        key={talentId}
                        className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/30 dark:hover:border-blue-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-center space-y-4"
                    >
                        <div className="space-y-4">
                            {/* Avatar */}
                            <div className="w-20 h-20 rounded-2xl bg-blue-600 dark:bg-blue-500 text-white font-bold text-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform duration-300">
                                {initial}
                            </div>

                            {/* Infos principales */}
                            <div className="space-y-1">
                                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {name}
                                </h3>
                                <p className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 tracking-wide">
                                    {role}
                                </p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                                    {t.location || 'Dakar, Sénégal'}
                                </p>
                            </div>

                            {/* Badges Compétences */}
                            {t.skills && t.skills.length > 0 && (
                                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                                    {t.skills.slice(0, 3).map((skill, sIdx) => (
                                        <span
                                            key={sIdx}
                                            className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Bouton d'action */}
                        <div className="pt-2">
                            <Link
                                to={`/talents/${talentId}`}
                                className="block w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 font-bold text-[11px] tracking-wide hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-colors cursor-pointer"
                            >
                                Voir le Profil
                            </Link>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}