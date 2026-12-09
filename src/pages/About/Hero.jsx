
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-slate-950 text-white">
            <img
                src="/img/photos/hero-accueil.jpg"
                alt=""
                className="absolute inset-0 -z-10 size-full object-cover opacity-30 sm:opacity-40"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
            <div className="motif-wax-soft absolute inset-0 -z-10 opacity-[0.08]" />

            <div className="mx-auto grid min-h-[530px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
                <div className="max-w-3xl">
                    <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200">
                        <span className="size-2 rounded-full bg-amber-300" aria-hidden="true" />
                        À propos de SEN TALENTA
                    </p>
                    <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                        Le talent est partout.
                        <span className="mt-2 block text-amber-300">
                            Les opportunités aussi.
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
                        Nous accompagnons les talents des industries culturelles et créatives
                        d’Afrique avec des ressources, des formations et des opportunités
                        pour faire grandir leurs projets.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/auth/register"
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
                        >
                            Rejoindre la communauté
                            <HiOutlineArrowRight size={18} aria-hidden="true" />
                        </Link>
                        <a
                            href="#notre-mission"
                            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
                        >
                            Découvrir notre démarche
                        </a>
                    </div>

                    <ul className="mt-10 flex flex-wrap gap-2 text-sm font-medium text-slate-200">
                        {['Formation', 'Accompagnement', 'Financement'].map((item) => (
                            <li
                                key={item}
                                className="rounded-full border border-white/15 bg-white/5 px-4 py-2"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="hidden justify-self-end lg:block">
                    <div className="max-w-xs rounded-3xl border border-white/15 bg-slate-950/45 p-6 shadow-2xl backdrop-blur-sm">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                            Notre conviction
                        </p>
                        <p className="mt-4 font-display text-2xl font-bold leading-snug text-white">
                            La culture est une force vivante, créative et porteuse d’avenir.
                        </p>
                        <div className="mt-6 h-1.5 w-16 rounded-full bg-amber-400" />
                    </div>
                </div>
            </div>
            <div className="bande-wax" aria-hidden="true" />
        </section>
    );
}