import { HiOutlineChatAlt2 } from 'react-icons/hi';

export default function Hero() {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-16 text-center">
            <div className="max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineChatAlt2 size={16} /> Assistance & Échanges
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    Contactez l'Équipe TALENTA
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
                    Une question sur nos formations, un projet de partenariat ou une demande d'assistance ? Notre équipe est à votre écoute.
                </p>
            </div>
        </section>
    );
}