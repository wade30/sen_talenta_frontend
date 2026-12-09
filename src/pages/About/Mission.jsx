import { HiOutlineLightBulb } from 'react-icons/hi';

export default function Mission() {
    return (
        <article
            id="notre-mission"
            className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lift sm:p-9 dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="flex items-start justify-between gap-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                    <HiOutlineLightBulb size={24} aria-hidden="true" />
                </div>
                <span className="font-display text-5xl font-extrabold leading-none text-slate-100 dark:text-slate-800" aria-hidden="true">
                    01
                </span>
            </div>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                Notre mission
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Transformer le potentiel en projets durables.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                SEN TALENTA aide les créateurs et les acteurs culturels à structurer
                leurs initiatives grâce à des parcours de formation, d’incubation et
                d’accès au financement participatif.
            </p>
        </article>
    );
}