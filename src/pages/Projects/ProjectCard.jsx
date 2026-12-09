import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineSparkles, HiHeart, HiOutlineHeart } from 'react-icons/hi';

export default function ProjectCard({ project = {}, isFavorite = false, onToggleFavorite }) {
    const navigate = useNavigate();

    // Normalisation des propriétés (tolérance aux différents formats de données)
    const {
        id = "1",
        title = "Projet sans titre",
        category = "Général",
        subcategory,
        promoter = "Anonyme",
        tagline,
        summary,
        img,
        image,
        progress,
        raisedAmount,
        targetAmount,
        raisedText,
        stage,
        isIncubated
    } = project;

    // Déterminants calculés
    const projectImage = image || img || "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500&auto=format&fit=crop&q=80";
    const description = tagline || summary || "Aucune description disponible.";
    const displayCategory = subcategory || category;
    const showIncubated = isIncubated || stage === "incubated";

    // Calcul dynamique de la progression
    const computedProgress = progress !== undefined
        ? progress
        : (targetAmount && raisedAmount ? Math.min(Math.round((raisedAmount / targetAmount) * 100), 100) : 0);

    // Redirection directe vers la page de contribution
    const handleContribute = (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigate(`/projects/${id}/contribution`, { state: { project } });
    };

    return (
        <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between">

            {/* Visuel & Badges */}
            <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                    src={projectImage}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Tag Catégorie */}
                <span className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs text-slate-900 dark:text-slate-100 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg shadow-xs">
                    {displayCategory}
                </span>

                {/* Tag Incubation */}
                {showIncubated && (
                    <span className="absolute top-3 right-3 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
                        <HiOutlineSparkles size={11} />
                        Incubé
                    </span>
                )}

                {/* Bouton Favoris (Optionnel) */}
                {onToggleFavorite && (
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onToggleFavorite(id);
                        }}
                        className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-xs hover:scale-110 transition-transform cursor-pointer"
                    >
                        {isFavorite ? (
                            <HiHeart size={16} className="text-rose-500" />
                        ) : (
                            <HiOutlineHeart size={16} />
                        )}
                    </button>
                )}
            </div>

            {/* Contenu de la carte */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                    <p className="text-blue-600 dark:text-blue-400 text-[10px] font-extrabold uppercase tracking-widest">
                        Par {promoter}
                    </p>
                    <h3 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-tight line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed line-clamp-2">
                        {description}
                    </p>
                </div>

                {/* Barre de progression & Collecte */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-slate-900 dark:text-white font-black">
                            {raisedText || `${(raisedAmount || 0).toLocaleString()} FCFA`}
                        </span>
                        <span className="text-blue-600 dark:text-blue-400 font-extrabold">
                            {computedProgress}%
                        </span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-600 to-sky-500 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(Math.max(computedProgress, 0), 100)}%` }}
                        />
                    </div>
                </div>

                {/* Actions (Détails & Redirection vers Contribution) */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                        to={`/projects/${id}`}
                        state={{ project }}
                        className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px] py-2.5 rounded-xl transition-all text-center"
                    >
                        Découvrir
                    </Link>

                    <button
                        type="button"
                        onClick={handleContribute}
                        className="inline-flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-[10px] py-2.5 rounded-xl shadow-xs shadow-blue-600/20 transition-all cursor-pointer"
                    >
                        <span>Soutenir</span>
                        <HiOutlineArrowRight size={12} />
                    </button>
                </div>
            </div>
        </div>
    );
}