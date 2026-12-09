import React from 'react';

export default function LoginBanner() {
    return (
        <div className="relative h-full w-full rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950/20 to-slate-950 border border-slate-800 flex flex-col justify-between p-8 sm:p-10 shadow-lg font-sans antialiased">

            {/* Effet décoratif de fond */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Badge supérieur */}
            <div className="relative z-10">
                <span className="text-xs font-mono font-black text-violet-400 uppercase tracking-widest bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full inline-block">
                    SENTALENTA Platform
                </span>
            </div>

            {/* Témoignage / Message d'inspiration */}
            <div className="relative z-10 space-y-6 my-auto py-8 max-w-full">
                <blockquote className="text-base sm:text-lg font-extrabold text-slate-200 leading-relaxed italic break-words">
                    « SENTALENTA a transformé la façon dont nous finançons nos projets créatifs. Un écosystème unique pour l'innovation et les talents. »
                </blockquote>

                <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/40 flex items-center justify-center font-black text-violet-400 text-xs flex-shrink-0">
                        AM
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-black text-white uppercase tracking-wider truncate">Aminata Mbaye</p>
                        <p className="text-[11px] text-slate-400 font-medium truncate">Réalisatrice & Lauréate Bourse 2025</p>
                    </div>
                </div>
            </div>

            {/* Footer d'information */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-500 font-mono pt-4 border-t border-slate-800/60">
                <span>© SENTALENTA 2026</span>
                <span>Dakar, Sénégal</span>
            </div>
        </div>
    );
}