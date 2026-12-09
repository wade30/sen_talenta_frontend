import { HiOutlineShieldExclamation, HiOutlineArrowLeft } from 'react-icons/hi';

export default function Forbidden() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-md w-full text-center space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineShieldExclamation size={16} /> Erreur 403
                </div>

                <div className="space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        Accès Refusé
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                        Vous n'avez pas les permissions suffisantes pour consulter cette ressource. Veuillez contacter l'administrateur si vous pensez qu'il s'agit d'une erreur.
                    </p>
                </div>

                <div className="pt-2">
                    <button
                        onClick={() => window.history.back()}
                        className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all inline-flex items-center gap-2"
                    >
                        <HiOutlineArrowLeft size={16} /> Page Précédente
                    </button>
                </div>
            </div>
        </div>
    );
}
