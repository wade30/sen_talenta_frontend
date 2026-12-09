import { useCallback, useEffect, useState } from "react";
import {
    HiOutlineArrowDown,
    HiOutlineArrowUp,
    HiOutlineCash,
    HiOutlineCreditCard,
    HiOutlineRefresh,
} from "react-icons/hi";

import { walletAPI } from "@/services/api/services.js";

const formatMontant = (montant, devise = "XOF") => {
    const valeur = Number(montant);
    if (!Number.isFinite(valeur)) return "—";

    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: devise,
        maximumFractionDigits: 0,
    }).format(valeur);
};

const formatDate = (date) => {
    const valeur = new Date(date);
    if (Number.isNaN(valeur.getTime())) return "Date inconnue";

    return new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(valeur);
};

const extraireDonnees = (reponse) => reponse?.data ?? reponse ?? {};

const extraireMouvements = (reponse) => {
    const donnees = extraireDonnees(reponse);
    if (Array.isArray(donnees)) return donnees;
    return donnees.results ?? donnees.transactions ?? donnees.mouvements ?? [];
};

export default function WalletPage() {
    const [portefeuille, setPortefeuille] = useState({});
    const [mouvements, setMouvements] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    const chargerPortefeuille = useCallback(async () => {
        setChargement(true);
        setErreur("");

        const [soldeResultat, mouvementsResultat] = await Promise.allSettled([
            walletAPI.getBalance(),
            walletAPI.getTransactions(),
        ]);

        setPortefeuille(
            soldeResultat.status === "fulfilled"
                ? extraireDonnees(soldeResultat.value)
                : {}
        );
        setMouvements(
            mouvementsResultat.status === "fulfilled"
                ? extraireMouvements(mouvementsResultat.value)
                : []
        );

        if (soldeResultat.status === "rejected" && mouvementsResultat.status === "rejected") {
            setErreur(
                soldeResultat.reason?.response?.data?.detail ||
                    "Impossible de charger votre portefeuille pour le moment."
            );
        }

        setChargement(false);
    }, []);

    useEffect(() => {
        void Promise.resolve().then(chargerPortefeuille);
    }, [chargerPortefeuille]);

    const solde = portefeuille.solde ?? portefeuille.balance ?? portefeuille.available_balance ?? 0;
    const enAttente = portefeuille.en_attente ?? portefeuille.pending_balance ?? portefeuille.pending ?? 0;
    const devise = portefeuille.devise ?? portefeuille.currency ?? "XOF";

    return (
        <section className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Finances</p>
                    <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Mon portefeuille</h1>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Consultez votre solde et vos derniers mouvements.</p>
                </div>
                <button type="button" onClick={chargerPortefeuille} disabled={chargement} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                    <HiOutlineRefresh className={chargement ? "animate-spin" : ""} size={18} /> Actualiser
                </button>
            </div>

            {erreur && <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-900/70 dark:bg-red-950/30 dark:text-red-300">{erreur}</div>}

            <div className="grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white shadow-lg md:col-span-2">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-sm font-semibold text-blue-100">Solde disponible</p>
                            <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{chargement ? "Chargement…" : formatMontant(solde, devise)}</p>
                        </div>
                        <HiOutlineCreditCard size={30} className="text-blue-100" />
                    </div>
                    <p className="mt-6 text-xs text-blue-100">Les fonds disponibles sont prêts à être utilisés sur la plateforme.</p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <HiOutlineCash size={25} className="text-amber-600 dark:text-amber-400" />
                    <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">En attente</p>
                    <p className="mt-1 text-2xl font-black">{chargement ? "…" : formatMontant(enAttente, devise)}</p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Montants en cours de traitement.</p>
                </article>
            </div>

            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                    <h2 className="font-bold">Derniers mouvements</h2>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{mouvements.length} mouvement{mouvements.length > 1 ? "s" : ""}</span>
                </div>

                {chargement ? (
                    <div className="space-y-3 p-5" aria-label="Chargement des mouvements">
                        {[1, 2, 3].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />)}
                    </div>
                ) : mouvements.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">Aucun mouvement à afficher pour le moment.</div>
                ) : (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                        {mouvements.map((mouvement, index) => {
                            const montant = Number(mouvement.montant ?? mouvement.amount ?? 0);
                            const estDebit = mouvement.type === "debit" || montant < 0;
                            const montantAbsolu = Math.abs(montant);
                            return <li key={mouvement.id ?? index} className="flex items-center gap-3 px-5 py-4">
                                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${estDebit ? "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"}`}>
                                    {estDebit ? <HiOutlineArrowUp size={19} /> : <HiOutlineArrowDown size={19} />}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold">{mouvement.libelle ?? mouvement.label ?? mouvement.description ?? "Mouvement de portefeuille"}</p>
                                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{formatDate(mouvement.date ?? mouvement.created_at ?? mouvement.createdAt)}</p>
                                </div>
                                <p className={`shrink-0 text-sm font-black ${estDebit ? "text-red-700 dark:text-red-300" : "text-emerald-700 dark:text-emerald-300"}`}>{estDebit ? "−" : "+"}{formatMontant(montantAbsolu, mouvement.devise ?? mouvement.currency ?? devise)}</p>
                            </li>;
                        })}
                    </ul>
                )}
            </article>
        </section>
    );
}
