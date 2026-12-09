import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { donationAPI } from "@/services/api/services.js";

const formatMontant = (montant, devise = "XOF") => {
    const valeur = Number(montant);

    if (!Number.isFinite(valeur)) {
        return "—";
    }

    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: devise,
        maximumFractionDigits: 0,
    }).format(valeur);
};

const formatDate = (date) => {
    if (!date) return "Date inconnue";

    const valeur = new Date(date);

    if (Number.isNaN(valeur.getTime())) {
        return "Date inconnue";
    }

    return new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "medium",
    }).format(valeur);
};

const obtenirStatut = (statut) => {
    const valeur = String(statut || "").toUpperCase();

    const statuts = {
        PAID: {
            label: "Payée",
            classes: "bg-emerald-100 text-emerald-700",
        },
        SUCCESS: {
            label: "Réussie",
            classes: "bg-emerald-100 text-emerald-700",
        },
        PENDING: {
            label: "En attente",
            classes: "bg-amber-100 text-amber-700",
        },
        FAILED: {
            label: "Échouée",
            classes: "bg-red-100 text-red-700",
        },
        CANCELLED: {
            label: "Annulée",
            classes: "bg-slate-100 text-slate-600",
        },
    };

    return statuts[valeur] || {
        label: statut || "Non renseigné",
        classes: "bg-slate-100 text-slate-600",
    };
};

const extraireContributions = (reponse) => {
    const donnees = reponse?.data ?? reponse;

    if (Array.isArray(donnees)) {
        return donnees;
    }

    if (Array.isArray(donnees?.results)) {
        return donnees.results;
    }

    if (Array.isArray(donnees?.contributions)) {
        return donnees.contributions;
    }

    return [];
};

export default function Donations() {
    const [contributions, setContributions] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    const chargerContributions = useCallback(async () => {
        setChargement(true);
        setErreur("");

        try {
            const reponse = await donationAPI.getMine();
            setContributions(extraireContributions(reponse));
        } catch (error) {
            console.error(
                "[SEN TALENTA] Erreur de chargement des contributions :",
                error
            );

            const status = error?.response?.status;

            if (status === 404) {
                setErreur(
                    "La route des contributions personnelles est introuvable côté API. Vérifie l’URL configurée dans le service frontend et les routes Django."
                );
            } else if (status === 401) {
                setErreur(
                    "Ta session a expiré. Connecte-toi à nouveau pour consulter tes contributions."
                );
            } else {
                setErreur(
                    error?.response?.data?.detail ||
                    "Impossible de charger tes contributions pour le moment."
                );
            }
        } finally {
            setChargement(false);
        }
    }, []);

    useEffect(() => {
        chargerContributions();
    }, [chargerContributions]);

    const totalContributions = contributions.reduce((total, contribution) => {
        const montant = Number(
            contribution?.amount ??
            contribution?.montant ??
            contribution?.amount_paid ??
            0
        );

        return total + (Number.isFinite(montant) ? montant : 0);
    }, 0);

    if (chargement) {
        return (
            <section className="space-y-6" aria-busy="true">
                <div>
                    <div className="h-8 w-56 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                </div>

                <div className="h-32 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
                <div className="h-48 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            </section>
        );
    }

    return (
        <section className="space-y-6">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Mes contributions
                    </h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Consulte l’historique de tes soutiens aux projets.
                    </p>
                </div>

                <Link
                    to="/projects"
                    className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Découvrir les projets
                </Link>
            </header>

            {erreur && (
                <div
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                    role="alert"
                >
                    <p>{erreur}</p>

                    <button
                        type="button"
                        onClick={chargerContributions}
                        className="mt-3 font-semibold underline underline-offset-4"
                    >
                        Réessayer
                    </button>
                </div>
            )}

            {!erreur && (
                <>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Total de mes contributions
                        </p>

                        <p className="mt-2 text-3xl font-bold text-blue-700 dark:text-blue-400">
                            {formatMontant(totalContributions)}
                        </p>

                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            {contributions.length} contribution
                            {contributions.length > 1 ? "s" : ""}
                        </p>
                    </div>

                    {contributions.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Aucune contribution pour le moment
                            </h2>

                            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                                Tes contributions apparaîtront ici après ton premier soutien.
                            </p>

                            <Link
                                to="/projects"
                                className="mt-5 inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                Explorer les projets
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                                    <thead className="bg-slate-50 dark:bg-slate-950">
                                    <tr>
                                        <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Projet
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Montant
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Date
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Statut
                                        </th>
                                    </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {contributions.map((contribution, index) => {
                                        const id =
                                            contribution?.id ??
                                            contribution?.uuid ??
                                            index;

                                        const projet =
                                            contribution?.project ??
                                            contribution?.projet ??
                                            {};

                                        const titre =
                                            projet?.title ??
                                            projet?.titre ??
                                            contribution?.project_title ??
                                            contribution?.projet_titre ??
                                            "Projet sans titre";

                                        const montant =
                                            contribution?.amount ??
                                            contribution?.montant ??
                                            contribution?.amount_paid ??
                                            0;

                                        const devise =
                                            contribution?.currency ??
                                            contribution?.devise ??
                                            "XOF";

                                        const statut = obtenirStatut(
                                            contribution?.status ??
                                            contribution?.statut
                                        );

                                        const date =
                                            contribution?.created_at ??
                                            contribution?.date_creation ??
                                            contribution?.createdAt;

                                        const projectId =
                                            projet?.id ??
                                            projet?.uuid ??
                                            contribution?.project_id;

                                        return (
                                            <tr key={id}>
                                                <td className="px-5 py-4 text-sm font-medium text-slate-900 dark:text-white">
                                                    {projectId ? (
                                                        <Link
                                                            to={`/projects/${encodeURIComponent(projectId)}`}
                                                            className="hover:text-blue-600 dark:hover:text-blue-400"
                                                        >
                                                            {titre}
                                                        </Link>
                                                    ) : (
                                                        titre
                                                    )}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700 dark:text-slate-300">
                                                    {formatMontant(montant, devise)}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                                                    {formatDate(date)}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4">
                                                        <span
                                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statut.classes}`}
                                                        >
                                                            {statut.label}
                                                        </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
