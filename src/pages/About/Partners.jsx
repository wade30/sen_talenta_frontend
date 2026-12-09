
export default function Partners() {
    return (
        <div className="text-center">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Un écosystème construit avec
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {['Fadioum Hip Hop', 'Naatangue IN', 'Naatangue Tech'].map((partner) => (
                    <li
                        key={partner}
                        className="flex min-h-20 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 font-display text-lg font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                        {partner}
                    </li>
                ))}
            </ul>
        </div>
    );
}