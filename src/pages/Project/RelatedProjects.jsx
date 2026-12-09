import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineSparkles } from 'react-icons/hi';

// Liste globale de secours des projets suggérés
const ALL_PROJECTS = [
    {
        id: "prod-1",
        domainId: "production",
        title: "Album Afrobeats 'Senegal Vision'",
        category: "Musique",
        summary: "Enregistrement et distribution internationale d'un album fusionnant traditions et sonorités modernes.",
        raisedText: "4 500 000 FCFA",
        targetText: "5 000 000 FCFA",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "eve-1",
        domainId: "evenementiel",
        title: "Festival Panafricain des Arts Numériques",
        category: "Événementiel",
        summary: "Grand rassemblement annuel d'artistes 3D, NFT et créateurs d'expérience immersive.",
        raisedText: "7 000 000 FCFA",
        targetText: "10 000 000 FCFA",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "cin-1",
        domainId: "cinema",
        title: "Série TV 'Sahel Story' - Épisode Pilote",
        category: "Audiovisuel",
        summary: "Production d'une série dramatique à fort impact culturel valorisant le patrimoine du Sahel.",
        raisedText: "18 500 000 FCFA",
        targetText: "20 000 000 FCFA",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "mod-1",
        domainId: "mode",
        title: "Dakar Fashion Tech Hub & Textile Durable",
        category: "Mode & Design",
        summary: "Atelier de création textile utilisant l'impression 3D et le recyclage de cotons locaux.",
        raisedText: "12 500 000 FCFA",
        targetText: "15 000 000 FCFA",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=80"
    }
];

export default function RelatedProjects({ currentId, projects = ALL_PROJECTS }) {
    const navigate = useNavigate();

    // Filtrer pour exclure le projet courant
    const filteredProjects = projects.filter(p => p.id !== currentId).slice(0, 2);

    const handleSelectProject = (project) => {
        // Défilement automatique vers le haut de la page lors de la navigation
        window.scrollTo({ top: 0, behavior: 'smooth' });
        navigate(`/projects/${project.id}`, { state: { project } });
    };

    if (filteredProjects.length === 0) return null;

    return (
        <div className="space-y-4 pt-4 border-t border-slate-200/60 dark:border-slate-800 transition-colors duration-300">
            {/* Titre de section */}
            <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider flex items-center gap-2">
                <HiOutlineSparkles size={16} className="text-blue-600 dark:text-blue-400" />
                <span>Projets similaires à explorer</span>
            </h2>

            {/* Grille de cartes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredProjects.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => handleSelectProject(item)}
                        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40 dark:hover:border-blue-500/40 rounded-2xl p-3.5 flex items-center gap-3.5 shadow-xs transition-all duration-300 cursor-pointer group"
                    >
                        {/* Miniature */}
                        <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200/50 dark:border-slate-700/50">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        {/* Contenu */}
                        <div className="flex-1 min-w-0 space-y-0.5">
                            <span className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                                {item.category}
                            </span>
                            <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-medium line-clamp-1 leading-snug">
                                {item.summary}
                            </p>
                        </div>

                        {/* Bouton d'action */}
                        <button
                            type="button"
                            className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-300 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0 cursor-pointer"
                        >
                            <HiOutlineArrowRight size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}