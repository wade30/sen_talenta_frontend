export default function TitreSection({ titre, texte, action, className = '' }) {
    return (
        <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
            <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">{titre}</h2>
                {texte && <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">{texte}</p>}
            </div>
            {action}
        </div>
    );
}
