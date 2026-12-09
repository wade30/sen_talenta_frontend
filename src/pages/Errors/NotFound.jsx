import { HiOutlineQuestionMarkCircle, HiOutlineHome } from 'react-icons/hi';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-md w-full text-center space-y-6 relative z-10">
                {/* Big Visual Number */}
                <div className="relative">
                    <span className="text-8xl sm:text-9xl font-bold text-slate-900 select-none">404</span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                            <HiOutlineQuestionMarkCircle size={16} /> Page Introuvable
                        </span>
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                        Oups ! Vous êtes perdu ?
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                        La page que vous recherchez n'existe pas, a été déplacée ou est temporairement indisponible.
                    </p>
                </div>

                <div className="pt-2">
                    <a
                        href="/dashboard"
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-500/10 inline-flex items-center gap-2"
                    >
                        <HiOutlineHome size={16} /> Retour au Dashboard
                    </a>
                </div>
            </div>
        </div>
    );
}