import { Link } from "react-router-dom";
import {
    HiOutlineLocationMarker,
    HiOutlineHeart,
} from "react-icons/hi";

import Jauge from "../ui/Jauge.jsx";
import Badge from "../ui/Badge.jsx";

import { secteurLabel } from "@/config/brand.js";
import { libelleDelai } from "@/lib/format.js";
import { avatarDe } from "@/lib/avatar.js";

const formatMontant = (montant) =>
    new Intl.NumberFormat("fr-FR", {
        maximumFractionDigits: 0,
    }).format(Number(montant) || 0);

export default function ProjetCard({ projet }) {
    // Évite les erreurs si une carte reçoit une donnée invalide.
    if (!projet || typeof projet !== "object") {
        console.error(
            "[SEN TALENTA] ProjetCard : propriété projet absente ou invalide.",
            projet
        );

        return null;
    }

    const identifiant = projet.id;

    if (!identifiant) {
        console.error(
            "[SEN TALENTA] Le projet doit posséder un id ou un slug.",
            projet
        );

        return null;
    }

    const objectif = Math.max(0, Number(projet.objectif) || 0);
    const collecte = Math.max(0, Number(projet.collecte) || 0);
    const contributeurs = Math.max(
        0,
        Number(projet.contributeurs) || 0
    );

    const atteint = objectif > 0 && collecte >= objectif;

    const urlDetail = `/projects/${identifiant}`;
    const urlContribution = `/projects/${identifiant}/contribute`;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift transition-transform duration-200 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
            {/* Image et catégorie */}
            <Link
                to={urlDetail}
                className="relative block aspect-[3/2] overflow-hidden bg-slate-200 dark:bg-slate-800"
                aria-label={`Voir le projet ${projet.titre || ""}`}
            >
                <img
                    src={
                        projet.image ||
                        "/img/photos/projet-placeholder.jpg"
                    }
                    alt={projet.titre || "Projet artistique"}
                    loading="lazy"
                    style={{
                        objectPosition: projet.imagePosition || "center",
                    }}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                            "/img/photos/projet-placeholder.jpg";
                    }}
                />

                <Badge
                    ton="soleil"
                    className="absolute left-3 top-3 shadow-sm"
                >
                    {secteurLabel(projet.secteur)}
                </Badge>

                {atteint && (
                    <Badge
                        ton="succes"
                        className="absolute right-3 top-3 shadow-sm"
                    >
                        Objectif atteint
                    </Badge>
                )}
            </Link>

            {/* Informations du projet */}
            <div className="flex flex-1 flex-col gap-4 p-5">
                <div>
                    <h3 className="text-xl font-bold leading-snug text-slate-900 dark:text-white">
                        <Link
                            to={urlDetail}
                            className="transition-colors hover:text-blue-700 dark:hover:text-blue-300"
                        >
                            {projet.titre || "Projet sans titre"}
                        </Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {projet.resume ||
                            projet.description ||
                            "Aucune description disponible."}
                    </p>
                </div>

                {/* Porteur et localisation */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <img
                            src={avatarDe(projet.porteur?.id)}
                            alt=""
                            loading="lazy"
                            className="size-9 shrink-0 rounded-full object-cover"
                        />

                        <div className="min-w-0 text-sm leading-tight">
                            <strong className="block truncate text-slate-900 dark:text-white">
                                {projet.porteur?.nom || "Porteur du projet"}
                            </strong>

                            <span className="mt-1 inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                                <HiOutlineLocationMarker
                                    aria-hidden="true"
                                />
                                {projet.ville || "Sénégal"}
                            </span>
                        </div>
                    </div>

                    <span
                        className="chiffre inline-flex shrink-0 items-center gap-1 text-sm text-slate-600 dark:text-slate-300"
                        aria-label={`${contributeurs} contributeurs`}
                    >
                        <HiOutlineHeart aria-hidden="true" />
                        {contributeurs}
                    </span>
                </div>

                {/* Barre de financement */}
                <div className="mt-auto pt-1">
                    <Jauge
                        collecte={collecte}
                        objectif={objectif}
                    />

                    <div className="mt-2 flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-slate-900 dark:text-white">
                            {formatMontant(collecte)} FCFA
                        </span>

                        <span className="text-right text-slate-500 dark:text-slate-400">
                            sur {formatMontant(objectif)} FCFA
                        </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        {projet.fin
                            ? libelleDelai(projet.fin)
                            : "Date de fin non précisée"}
                    </p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                        to={urlDetail}
                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-blue-600 px-3 py-2 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-slate-800"
                    >
                        Voir le détail
                    </Link>

                    {projet.campaignId ? (
                        <Link
                            to={urlContribution}
                            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Contribuer
                        </Link>
                    ) : (
                        <span
                            aria-disabled="true"
                            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-100 px-3 py-2 text-center text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        >
                            Campagne à venir
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}
