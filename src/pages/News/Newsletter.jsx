import { useState } from 'react';
import { HiOutlineMail } from 'react-icons/hi';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    return (
        <section className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 sm:p-12 text-slate-950">
            <div className="max-w-2xl mx-auto text-center space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-950/10 flex items-center justify-center mx-auto text-slate-950">
                    <HiOutlineMail size={24} />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Restez informé des tendances ICC
                    </h2>
                    <p className="text-xs sm:text-sm font-bold opacity-90">
                        Abonnez-vous à la newsletter TALENTA pour recevoir chaque semaine nos analyses, appels à projets et actualités.
                    </p>
                </div>

                {subscribed ? (
                    <div className="bg-slate-950 text-emerald-400 font-bold text-xs py-3.5 px-6 rounded-2xl">
                        Merci pour votre inscription !
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Entrez votre adresse e-mail"
                            className="flex-1 bg-slate-950/10 border border-slate-950/20 rounded-2xl px-4 py-3.5 text-xs text-slate-950 placeholder-slate-800 font-bold outline-none focus:border-slate-950"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs px-8 py-3.5 rounded-2xl transition-all whitespace-nowrap"
                        >
                            S'abonner
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}