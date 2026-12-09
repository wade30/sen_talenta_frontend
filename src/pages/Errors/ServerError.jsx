import { HiOutlineExclamation, HiOutlineRefresh } from 'react-icons/hi';

export default function ServerError() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-md w-full text-center space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineExclamation size={16} /> Erreur 500
                </div>

                <div className="space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        Erreur Serveur
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                        Un problème inattendu est survenu sur nos serveurs. Nos équipes techniques ont été notifiées et travaillent à sa résolution.
                    </p>
                </div>

                <div className="pt-2">
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-500/10 inline-flex items-center gap-2"
                    >
                        <HiOutlineRefresh size={16} /> Réessayer
                    </button>
                </div>
            </div>
        </div>
    );
}