import { useState } from "react";
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineLockClosed } from "react-icons/hi";
import toast from "react-hot-toast";

function Option({ titre, description, active, onChange }) {
    return (
        <label className="flex cursor-pointer items-start justify-between gap-5 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 dark:border-slate-800 dark:hover:border-blue-900">
            <span>
                <span className="block text-sm font-bold">{titre}</span>
                <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">{description}</span>
            </span>
            <input
                type="checkbox"
                checked={active}
                onChange={(event) => onChange(event.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-blue-700"
            />
        </label>
    );
}

export default function SettingsPage() {
    const [email, setEmail] = useState(true);
    const [projets, setProjets] = useState(true);
    const [marketing, setMarketing] = useState(false);

    const enregistrer = () => {
        toast.success("Vos préférences ont été enregistrées.");
    };

    return (
        <section className="mx-auto max-w-4xl space-y-6">
            <header>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Compte</p>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Paramètres</h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Gérez les préférences de votre espace donateur.</p>
            </header>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"><HiOutlineBell size={21} /></span>
                    <div><h2 className="font-black">Notifications</h2><p className="text-sm text-slate-600 dark:text-slate-400">Choisissez les messages que vous souhaitez recevoir.</p></div>
                </div>
                <div className="mt-5 space-y-3">
                    <Option titre="Notifications par e-mail" description="Recevez les informations importantes de votre compte." active={email} onChange={setEmail} />
                    <Option titre="Mises à jour des projets soutenus" description="Soyez informé de l'avancement et des actualités des projets." active={projets} onChange={setProjets} />
                    <Option titre="Actualités de SEN TALENTA" description="Recevez les nouvelles, événements et recommandations de la plateforme." active={marketing} onChange={setMarketing} />
                </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"><HiOutlineLockClosed size={21} /></span><div><h2 className="font-black">Sécurité</h2><p className="text-sm text-slate-600 dark:text-slate-400">Vos données sont protégées et accessibles uniquement depuis votre compte.</p></div></div>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300"><HiOutlineCheckCircle size={18} /> Session sécurisée</p>
            </article>

            <button type="button" onClick={enregistrer} className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-950">Enregistrer les préférences</button>
        </section>
    );
}
