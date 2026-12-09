import React, { useState } from 'react';
import { HiOutlineLocationMarker, HiOutlineSparkles, HiOutlineShare, HiCheck } from 'react-icons/hi';

export default function Hero({ project = {} }) {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const shareData = {
            title: project?.title || 'Projet TALENTA',
            text: project?.tagline || 'Découvrez ce projet sur la plateforme TALENTA',
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // Annulation de l'API Share
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // Image de fond par défaut si le projet n'a pas d'image
    const bgImage = project?.heroImage || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200';

    return (
        <section className="relative w-full bg-slate-950 text-white overflow-hidden py-12 sm:py-20 border-b border-slate-800 transition-colors duration-300">

            {/* 1. IMAGE DE FOND AVEC DÉGRADÉ OMBRÉ (Effet ONAS) */}
            <div className="absolute inset-0 z-0">
                <img
                    src={bgImage}
                    alt={project?.title || 'Hero Background'}
                    className="w-full h-full object-cover object-right-top sm:object-right opacity-40 mix-blend-luminosity scale-105"
                />
                {/* Overlay bleu nuit / noir progressif de la gauche vers la droite */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            {/* 2. MOTIFS EN FILIGRANE & TYPOGRAPHIE GÉANTE DU FOND */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                {/* Filigrane SVG répétitif (motif gouttes/motifs géométriques) */}
                <div
                    className="absolute inset-0 opacity-[0.03] text-white"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 C35 25 45 35 30 50 C15 35 25 25 30 10 Z' fill='currentColor'/%3E%3C/svg%3E")`,
                        backgroundSize: '80px 80px'
                    }}
                />

                {/* Chiffre / Texte géant en filigrane (comme le "1996" sur le site de l'ONAS) */}
                <span className="absolute -bottom-10 right-10 text-[180px] sm:text-[260px] font-black text-white/[0.03] leading-none tracking-tighter hidden sm:block">
                    2026
                </span>
            </div>

            {/* 3. CONTENU PRINCIPAL */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

                {/* Badges de certification & Bouton Partager */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md shadow-md">
                            {project?.category || 'Général'}
                        </span>

                        {(project?.isIncubated ?? true) && (
                            <span className="bg-white/10 backdrop-blur-md border border-white/20 text-blue-300 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md flex items-center gap-1.5 shadow-xs">
                                <HiOutlineSparkles size={13} className="text-amber-400" />
                                Certifié & Incubé TALENTA
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer px-4 py-2 rounded-xl border border-white/10"
                    >
                        {copied ? (
                            <>
                                <HiCheck size={16} className="text-emerald-400" />
                                <span className="text-emerald-400">Lien copié</span>
                            </>
                        ) : (
                            <>
                                <HiOutlineShare size={16} />
                                <span>Partager</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Titre & Accroche Style Hero Impactant */}
                <div className="space-y-4 max-w-3xl">
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-white drop-shadow-sm">
                        {project?.title ? (
                            <span>{project.title}</span>
                        ) : (
                            <>
                                <span className="text-blue-500">TALENTA</span>, hub de création & textile durable
                            </>
                        )}
                    </h1>
                    <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed drop-shadow-xs">
                        {project?.tagline || project?.summary || 'Atelier de création textile combinant modélisation 3D et coupe automatisée pour préserver l’artisanat tout en réduisant le gaspillage.'}
                    </p>
                </div>

                {/* Métadonnées Promoteur / Localisation */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-slate-800/80 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <p>
                        Porté par : <span className="text-white font-extrabold">{project?.promoter || 'Awa Diop'}</span>
                    </p>
                    <span className="hidden sm:inline w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    <p className="inline-flex items-center gap-1.5 text-slate-300">
                        <HiOutlineLocationMarker size={15} className="text-blue-400 shrink-0" />
                        <span>{project?.location || 'Dakar, Sénégal'}</span>
                    </p>
                </div>

            </div>
        </section>
    );
}