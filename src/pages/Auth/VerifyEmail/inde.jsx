import 'react';
import { HiOutlineMailOpen, HiOutlineRefresh } from 'react-icons/hi';

export default function VerifyEmail() {
    return (
        <main className="w-full min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 antialiased">
            <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-center">

                {/* Icône d'état */}
                <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mx-auto border border-blue-100">
                    <HiOutlineMailOpen size={28} />
                </div>

                {/* Contenu */}
                <div className="space-y-2">
                    <span className="text-[9px] font-black text-blue-700 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md inline-block">
                        Vérification
                    </span>
                    <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Vérifiez votre <span className="text-blue-700">Adresse Email</span>
                    </h1>
                    <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                        Un lien de confirmation sécurisé a été transmis à votre adresse email. Veuillez cliquer dessus pour activer pleinement votre profil.
                    </p>
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-2">
                    <a
                        href="/auth/login"
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-wider text-[10px] py-3.5 rounded-xl transition-all block shadow-md"
                    >
                        Continuer vers la connexion
                    </a>

                    <button
                        onClick={() => alert("Un nouveau lien de confirmation a été envoyé.")}
                        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-extrabold uppercase tracking-wider text-[9px] transition-colors"
                    >
                        <HiOutlineRefresh size={12} />
                        Renvoyer l'email de vérification
                    </button>
                </div>

            </div>
        </main>
    );
}