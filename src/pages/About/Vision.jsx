import { HiOutlineEye } from 'react-icons/hi';

export default function Vision() {
    return (
        <article className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lift sm:p-9 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-300">
                    <HiOutlineEye size={24} aria-hidden="true" />
                </div>
                <span className="font-display text-5xl font-extrabold leading-none text-slate-100 dark:text-slate-800" aria-hidden="true">
                    02
                </span>
            </div>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-sky-800 dark:text-sky-300">
                Notre vision
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Faire de la culture un moteur d’opportunités.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                Nous imaginons un écosystème où les talents, les citoyens et la diaspora
                peuvent contribuer au développement des industries culturelles et
                créatives, dans un cadre plus accessible et transparent.
            </p>
        </article>
    );
}