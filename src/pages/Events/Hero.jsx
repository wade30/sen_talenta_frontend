import { HiOutlineCalendar } from 'react-icons/hi';

export default function Hero() {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-16 text-center">
            <div className="max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
                    <HiOutlineCalendar size={16} /> Agenda & Rencontres Culturelles
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    Événements & Masterclasses
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
                    Participez aux forums, showcases, ateliers en ligne et sessions de networking pour développer votre réseau dans les industries créatives.
                </p>
            </div>
        </section>
    );
}