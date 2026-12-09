import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function CTA() {
    return (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 font-sans antialiased">
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-sky-600 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-500/10 relative overflow-hidden transition-colors duration-300">

                {/* Décoration lumineuse d'arrière-plan */}
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-sky-400/20 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-48 h-48 bg-blue-400/20 rounded-full blur-xl pointer-events-none" />

                {/* Textes de l'appel à l'action */}
                <div className="space-y-2 text-center md:text-left relative z-10 max-w-2xl">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                        Vous êtes un formateur ou un expert métier ?
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-blue-100 leading-relaxed">
                        Partagez votre expertise en créant un module de formation, un atelier pratique ou une masterclass sur TALENTA.
                    </p>
                </div>

                {/* Bouton d'action */}
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-blue-900 font-black text-xs uppercase tracking-wider px-7 py-4 rounded-2xl transition-all duration-200 whitespace-nowrap shadow-lg shadow-blue-950/20 active:scale-95 relative z-10 group cursor-pointer"
                >
                    <span>Proposer un cours</span>
                    <HiOutlineArrowRight size={16} className="text-blue-600 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>

            </div>
        </section>
    );
}