import { HiOutlineLockClosed, HiOutlineArrowRight, HiOutlineHome } from 'react-icons/hi';

export default function Unauthorized() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-md w-full text-center space-y-6 relative z-10">
                {/* Badge Status */}
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineLockClosed size={16} /> Erreur 401
                </div>

                {/* Main Content */}
                <div className="space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        Session Expirée
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                        Vous devez être connecté à votre compte TALENTA pour accéder à cette page. Veuillez vous identifier pour continuer.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                        href="/login"
                        className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
                    >
                        Se Connecter <HiOutlineArrowRight size={16} />
                    </a>
                    <a
                        href="/"
                        className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold text-xs px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <HiOutlineHome size={16} /> Accueil
                    </a>
                </div>
            </div>
        </div>
    );
}