import { Link } from 'react-router-dom';

export default function CTA() {
    return (
        <section className="px-4 pb-20 pt-4 sm:px-6 lg:px-8 lg:pb-28">
            <div className="motif-wax relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-14 text-white sm:px-12 sm:py-16">
                <div className="absolute inset-0 bg-slate-900/90" aria-hidden="true" />
                <div className="relative mx-auto max-w-3xl text-center">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-300">
                        À vous de jouer
                    </p>
                    <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Faites grandir votre projet avec nous.
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-200">
                        Vous êtes artiste, porteur de projet ou partenaire ? Rejoignez
                        une communauté qui croit au potentiel des industries culturelles
                        et créatives.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            to="/auth/register"
                            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
                        >
                            Rejoindre SEN TALENTA
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
                        >
                            Parlons de votre projet
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}