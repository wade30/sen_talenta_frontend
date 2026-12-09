
const TEAM = [
    { name: "Amadou Diop", role: "Directeur de l'Incubateur", avatar: "/img/avatars/a2.jpg" },
    { name: "Fatou Kiné Ndiayee", role: "Responsable Programmes EdTech", avatar: "/img/avatars/a1.jpg" },
    { name: "Ibrahima Kane", role: "Coordinateur Alliances & Diaspora", avatar: "/img/avatars/a4.jpg" }
];

export default function Team() {
    return (
        <div>
            <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                    Gouvernance
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    Des personnes engagées à vos côtés
                </h2>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                    Une équipe mobilisée pour accompagner les talents et faire vivre
                    l’écosystème.
                </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {TEAM.map((member) => (
                    <article
                        key={member.name}
                        className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-slate-100 ring-4 ring-slate-50 dark:bg-slate-800 dark:ring-slate-800">
                            <img
                                src={member.avatar}
                                alt=""
                                className="size-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                {member.name}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                {member.role}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}