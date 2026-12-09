import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineOfficeBuilding } from 'react-icons/hi';

export default function CTA() {
    return (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-600 to-sky-500 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-600/20 border border-blue-400/30">

                {/* Décoration lumineuse d'arrière-plan */}
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

                {/* Textes de l'appel à l'action */}
                <div className="space-y-3 text-center md:text-left relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-white bg-white/15 backdrop-blur-md px-3 py-1 rounded-md border border-white/20">
                        <HiOutlineOfficeBuilding size={14} />
                        Partenaires & Financeurs
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                        Vous êtes une institution ou une fondation ?
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-blue-50/90 leading-relaxed">
                        Publiez vos appels à projets et offres de financement directement auprès des créatifs et entrepreneurs de la plateforme TALENTA.
                    </p>
                </div>

                {/* Bouton d'action */}
                <Link
                    to="/contact"
                    className="group relative z-10 inline-flex items-center gap-2.5 bg-white hover:bg-slate-900 text-slate-950 hover:text-white font-black text-xs uppercase tracking-wider px-7 py-4 rounded-2xl transition-all duration-300 whitespace-nowrap shadow-xl hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                >
                    <span>Publier une opportunité</span>
                    <HiOutlineArrowRight size={16} className="text-blue-600 group-hover:text-sky-400 group-hover:translate-x-1 transition-all duration-200" />
                </Link>

            </div>
        </section>
    );
}