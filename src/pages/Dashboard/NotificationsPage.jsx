import { HiOutlineBell, HiOutlineCheckCircle } from "react-icons/hi";

export default function NotificationsPage() {
    return (
        <section className="mx-auto max-w-5xl space-y-6">
            <header>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    Centre de notifications
                </p>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                    Mes notifications
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Retrouvez ici les informations importantes liées à votre compte et à vos contributions.
                </p>
            </header>

            <article className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-12">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    <HiOutlineBell size={31} />
                </span>
                <h2 className="mt-5 text-lg font-black">Aucune nouvelle notification</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Vous serez informé ici des confirmations de contribution, des mises à jour de projets et des activités de votre compte.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <HiOutlineCheckCircle size={16} /> Vous êtes à jour
                </p>
            </article>
        </section>
    );
}
