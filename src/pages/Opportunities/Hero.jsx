import React from 'react';
import { HiOutlineBriefcase } from 'react-icons/hi';

export default function Hero() {
    // Image d'arrière-plan représentative des industries créatives et culturelles
    const bgImageUrl = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1920&q=80";

    return (
        <section className="relative py-20 text-center overflow-hidden transition-colors duration-300 font-sans antialiased border-b border-slate-200 dark:border-slate-800">

            {/* 1. Image d'arrière-plan */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 scale-105"
                style={{ backgroundImage: `url('${bgImageUrl}')` }}
            />

            {/* 2. Superposition (Overlay) pour garantir la lisibilité du texte */}
            <div className="absolute inset-0 bg-slate-950/80 dark:bg-slate-950/90 backdrop-blur-[2px]" />

            {/* 3. Lueur d'arrière-plan Bleue / Sky */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 dark:bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* 4. Contenu du Hero */}
            <div className="max-w-4xl mx-auto px-4 space-y-4 relative z-10">
                {/* Badge Blue/Sky */}
                <span className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-400/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider backdrop-blur-md shadow-sm">
                    <HiOutlineBriefcase size={16} className="text-sky-400" />
                    <span>Carrières & Financements</span>
                </span>

                {/* Titre principal */}
                <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-tight">
                    Opportunités & Appels à Projets
                </h1>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
                    Découvrez les bourses de création, résidences artistiques, appels d'offres et financements disponibles pour propulser vos projets culturels et créatifs.
                </p>
            </div>
        </section>
    );
}