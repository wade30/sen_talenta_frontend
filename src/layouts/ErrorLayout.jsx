import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { HiOutlineHome } from 'react-icons/hi';

export default function ErrorLayout() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 text-center relative overflow-hidden font-sans antialiased selection:bg-amber-500 selection:text-slate-950 transition-colors duration-300">

            {/* Décoration d'arrière-plan avec lueurs ambre */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Carte de message d'erreur */}
            <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-2xl relative z-10 transition-colors duration-300">

                {/* Zone d'injection du contenu d'erreur (404, 500, etc.) */}
                <Outlet />

                {/* Bouton de retour */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all duration-200 shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-105 active:scale-95"
                    >
                        <HiOutlineHome size={16} />
                        <span>Retourner à l'accueil</span>
                    </Link>
                </div>

            </div>

        </div>
    );
}