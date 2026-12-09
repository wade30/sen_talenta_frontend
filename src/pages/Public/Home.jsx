import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineSparkles, HiOutlineTrendingUp, HiOutlineAcademicCap, HiOutlineArrowRight } from 'react-icons/hi';

export default function Home() {
    return (
        <div className="space-y-20 pb-16">
            {/* Hero Section */}
            <section className="bg-slate-950 text-white py-20 border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                    <span className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                        <HiOutlineSparkles size={16} /> PLATEFORME AFRICAINE DES TALENTS CRÉATIFS
                    </span>
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight max-w-4xl mx-auto leading-tight">
                        Révéler, Structurer & Financer les <span className="text-amber-500">Talents Africains</span>
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-base max-w-2xl mx-auto font-medium leading-relaxed">
                        Plateforme culturelle dédiée à la mobilisation communautaire, au financement participatif et à l'accompagnement entrepreneurial des créatifs.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                        <Link to="/projects" className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2">
                            Explorer les Projets <HiOutlineArrowRight size={16} />
                        </Link>
                        <Link to="/projects" className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all">
                            Découvrir les projets
                        </Link>
                    </div>
                </div>
            </section>

            {/* Piliers Métiers */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-black">
                            <HiOutlineSparkles size={24} />
                        </div>
                        <h3 className="text-base font-black uppercase text-white">
    Industries créatives & culturelles
</h3>
<p className="text-xs text-slate-400 font-medium leading-relaxed">
    Musique, audiovisuel, mode, arts visuels, création de contenu et événements :
    TALENTA valorise les talents et leurs projets.
</p>
                    </div>

                    <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-black">
                            <HiOutlineTrendingUp size={24} />
                        </div>
                        <h3 className="text-base font-black uppercase text-white">
                          Financement participatif
                        </h3>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">
                          Permettre aux communautés et à la diaspora de contribuer au développement
                          de projets créatifs à travers des mécanismes de financement participatif.
                        </p>
   

                    </div>

                    <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-black">
                            <HiOutlineAcademicCap size={24} />
                        </div>
                        <h3 className="text-base font-black uppercase text-white">
    Structuration & accompagnement
</h3>
<p className="text-xs text-slate-400 font-medium leading-relaxed">
    Accompagner les porteurs de projets dans la structuration, le développement
    entrepreneurial, le mentorat et l'incubation.
</p>
                    </div>
                </div>
            </section>
        </div>
    );
}