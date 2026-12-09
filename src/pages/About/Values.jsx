import { HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineGlobeAlt } from 'react-icons/hi';

const VALUES = [
    { title: "Transparence", desc: "Construire une relation de confiance avec des parcours et des informations clairs.", icon: <HiOutlineShieldCheck size={22} /> },
    { title: "Inclusion", desc: "Rendre les ressources et les opportunités plus accessibles aux talents du continent.", icon: <HiOutlineUserGroup size={22} /> },
    { title: "Impact collectif", desc: "Mobiliser les communautés autour de projets culturels qui font grandir leur écosystème.", icon: <HiOutlineGlobeAlt size={22} /> }
];

export default function Values() {
    return (
        <div>
            <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                    Nos fondations
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    Les principes qui nous guident
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    Des engagements concrets pour faire grandir un écosystème créatif
                    plus ouvert et durable.
                </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
                {VALUES.map((val, index) => (
                    <article
                        key={val.title}
                        className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-amber-300">
                            {val.icon}
                            </div>
                            <span className="text-sm font-bold tabular-nums text-slate-400 dark:text-slate-500">
                                0{index + 1}
                            </span>
                        </div>
                        <h3 className="mt-7 font-display text-xl font-bold text-slate-900 dark:text-white">
                            {val.title}
                        </h3>
                        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                            {val.desc}
                        </p>
                    </article>
                ))}
            </div>
        </div>
    );
}