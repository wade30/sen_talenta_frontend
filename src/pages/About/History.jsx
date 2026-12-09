
export default function History() {
    return (
        <section className="motif-wax relative overflow-hidden bg-slate-900 py-20 text-white sm:py-24 dark:bg-slate-900">
            <div className="absolute inset-0 bg-slate-900/90" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:px-8">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-300">
                        Nos origines
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Une histoire portée par le collectif.
                    </h2>
                </div>
                <p className="max-w-3xl text-lg leading-8 text-slate-200">
                    Naatangue est né de la volonté d’acteurs institutionnels et de
                    professionnels de la création de mieux répondre aux difficultés
                    d’accès au financement et de structurer la chaîne de valeur
                    culturelle régionale.
                </p>
            </div>
        </section>
    );
}