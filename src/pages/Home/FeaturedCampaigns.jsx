import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlineSparkles, HiOutlineHeart, HiHeart } from 'react-icons/hi';

const FEATURED_CAMPAIGNS = [
    {
        id: "c1",
        title: "Album & Tournée Internationale de Xalass",
        promoter: "Xalass Music",
        type: "Crowdfunding Éthique",
        raisedAmount: 7500000,
        targetAmount: 10000000,
        raisedFormatted: "7 500 000 FCFA",
        daysLeft: "J-12",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "c2",
        title: "Production Masterclass Cinéma d'Animation",
        promoter: "Studio SunuArt",
        type: "Financement Citoyen",
        raisedAmount: 3200000,
        targetAmount: 4000000,
        raisedFormatted: "3 200 000 FCFA",
        daysLeft: "J-8",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "c3",
        title: "Atelier de Céramique & Artisanat de Thiès",
        promoter: "Maimouna Ba",
        type: "Prêt Solidaire",
        raisedAmount: 5100000,
        targetAmount: 6000000,
        raisedFormatted: "5 100 000 FCFA",
        daysLeft: "J-15",
        image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "c4",
        title: "Plateforme Numérique de Théâtre Sénégalais",
        promoter: "Théâtre National",
        type: "Mécénat Participatif",
        raisedAmount: 9800000,
        targetAmount: 10000000,
        raisedFormatted: "9 800 000 FCFA",
        daysLeft: "J-3",
        image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&auto=format&fit=crop&q=80"
    }
];

export default function FeaturedCampaigns() {
    const [favorites, setFavorites] = useState({});

    const toggleFavorite = (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <section className="w-full bg-slate-50/50 dark:bg-slate-950/50 py-16 lg:py-24 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

                {/* En-tête de section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8"
                >
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/60 px-3.5 py-1 rounded-full shadow-xs">
                            <HiOutlineSparkles size={13} />
                            Levées de fonds en cours
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Campagnes <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">Prioritaires</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-xl leading-relaxed">
                            Soutenez directement le financement de projets créatifs à fort impact culturel et socio-économique au Sénégal.
                        </p>
                    </div>

                    <Link
                        to="/funding"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap group"
                    >
                        <span>Soutenir une campagne</span>
                        <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Grille des 4 cartes campagnes animée */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {FEATURED_CAMPAIGNS.map((campaign) => (
                        <motion.div key={campaign.id} variants={cardVariants}>
                            <Link
                                to={`/campaigns/${campaign.id}`}
                                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 group h-full hover:-translate-y-1.5"
                            >
                                <div>
                                    {/* Visuel & Bouton favori */}
                                    <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
                                        <img
                                            src={campaign.image}
                                            alt={campaign.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <button
                                            onClick={(e) => toggleFavorite(e, campaign.id)}
                                            aria-label="Ajouter aux favoris"
                                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                                        >
                                            {favorites[campaign.id] ? (
                                                <HiHeart size={18} className="text-rose-500" />
                                            ) : (
                                                <HiOutlineHeart size={18} />
                                            )}
                                        </button>
                                    </div>

                                    {/* Contenu de la campagne */}
                                    <div className="p-4 space-y-2">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                            {campaign.promoter}
                                        </p>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {campaign.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Bas de carte : Montant financé & Jours restants */}
                                <div className="p-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                                    <span className="text-blue-600 dark:text-blue-400 font-extrabold">
                                        {campaign.raisedFormatted}
                                    </span>
                                    <span className="text-slate-400 font-medium text-[11px]">
                                        {campaign.daysLeft}
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}