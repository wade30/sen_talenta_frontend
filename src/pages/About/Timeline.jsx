
const MILESTONES = [
    { year: "2021 - 2023", title: "L'Éveil Associatif", desc: "Initiatives culturelles menées par Fadioum Hip Hop pour la visibilité des artistes locaux." },
    { year: "2024 - 2025", title: "La Transition Technologique", desc: "Alliance avec Univers de la Tech pour concevoir une architecture logicielle dédiée aux créateurs." },
    { year: "2026", title: "L'Écosystème Global", desc: "SEN TALENTA intègre NAATANGUE IN comme pôle fintech et edtech dédié à l'économie créative." }
];

export default function Timeline() {
    return (
        <section className="border-b border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                        Notre trajectoire
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                        De l’initiative à l’écosystème
                    </h2>
                    <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                        Chaque étape renforce les liens entre culture, accompagnement et
                        innovation.
                    </p>
                </div>

                <ol className="mt-12 grid gap-5 md:grid-cols-3">
                    {MILESTONES.map((milestone) => (
                        <li
                            key={milestone.year}
                            className="relative rounded-3xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900"
                        >
                            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                                {milestone.year}
                            </span>
                            <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                                {milestone.title}
                            </h3>
                            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                                {milestone.desc}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}