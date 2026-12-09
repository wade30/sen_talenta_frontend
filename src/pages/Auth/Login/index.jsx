import { Link } from 'react-router-dom';
import LoginForm from './LoginForm';
import SocialLogin from './SocialLogin';

export default function Login() {
    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 font-sans antialiased">
            <section className="w-full max-w-md bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10">
                <div className="w-full max-w-sm mx-auto space-y-6">

                    {/* En-tête */}
                    <header className="space-y-2 text-left">
                        <span className="bg-violet-500/10 text-violet-400 border border-violet-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block">
                            Espace membre
                        </span>

                        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                            Connexion
                        </h1>

                        <p className="text-xs text-slate-400 font-medium leading-relaxed">
                            Accédez à vos projets, vos opportunités et votre espace SEN TALENTA.
                        </p>
                    </header>

                    {/* Connexion sociale */}
                    <SocialLogin />

                    {/* Séparateur */}
                    <div className="relative flex items-center justify-center my-3">
                        <div className="border-t border-slate-800 w-full" />

                        <span className="bg-slate-900 px-3 text-[10px] font-black uppercase text-slate-500 absolute whitespace-nowrap">
                            Ou avec e-mail
                        </span>
                    </div>

                    {/* Formulaire de connexion */}
                    <LoginForm />

                    {/* Inscription */}
                    <p className="text-center text-xs text-slate-400 font-medium pt-2">
                        Vous n'avez pas encore de compte ?{' '}

                        <Link
                            to="/auth/register"
                            className="font-bold text-violet-400 hover:text-violet-300 underline underline-offset-4 transition-colors block sm:inline mt-1 sm:mt-0"
                        >
                            S'inscrire gratuitement
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
