import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    HiOutlineCheckCircle,
    HiOutlineExclamationCircle,
} from "react-icons/hi";

import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import Squelette from "../../../components/ui/Squelette.jsx";

import { useAuth } from "@/services/hooks/useAuth.js";
import {
    donationAPI,
    walletAPI,
} from "@/services/api/services.js";

import { OPPORTUNITES, joursRestants, jourCourt } from "../../../data/offres.js";
import { dateHeure } from "@/lib/format.js";
import { ROLES, roleLabel } from "../../../config/roles.js";
import { fcfa, dateLongue } from "../../../lib/format.js";
import { providerLabel } from "../../../config/payments.js";

const KYC = {
    verifie: ["succes", "Identité vérifiée"],
    en_cours: ["soleil", "Vérification en cours"],
    a_fournir: ["alerte", "Documents à fournir"],
    non_requis: ["neutre", "Non requise pour votre profil"],
};

const extraireListe = (response, cles = []) => {
    if (Array.isArray(response)) return response;

    for (const cle of cles) {
        if (Array.isArray(response?.[cle])) return response[cle];
    }

    if (Array.isArray(response?.results)) return response.results;

    return [];
};

const nombre = (value) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

function Carte({ titre, valeur, note, chargement }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {titre}
            </p>

            {chargement ? (
                <Squelette className="mt-2 h-9 w-32" />
            ) : (
                <p className="chiffre mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                    {valeur}
                </p>
            )}

            {note && (
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {note}
                </p>
            )}
        </div>
    );
}

export default function Overview() {
    const { user } = useAuth();

    const role = String(
        user?.account_type ??
        user?.role ??
        user?.account_type_display ??
        "donor"
    )
        .trim()
        .toLowerCase();

    const base = ROLES[role]?.base ?? "/dashboard/donor";

    const [contributions, setContributions] = useState([]);
    const [portefeuille, setPortefeuille] = useState(null);

    const [chargementContributions, setChargementContributions] = useState(true);
    const [chargementPortefeuille, setChargementPortefeuille] = useState(true);

    const [erreurContributions, setErreurContributions] = useState("");
    const [erreurPortefeuille, setErreurPortefeuille] = useState("");

    // Les services de rendez-vous et de formations ne figurent pas
    // dans le fichier services.js actuellement fourni.
    const rdv = useMemo(() => [], []);
    const formations = useMemo(() => [], []);

    useEffect(() => {
        let actif = true;

        async function chargerContributions() {
            try {
                setChargementContributions(true);
                setErreurContributions("");

                const response = await donationAPI.getMine();

                if (!actif) return;

                setContributions(
                    extraireListe(response, [
                        "contributions",
                        "results",
                        "data",
                    ])
                );
            } catch (error) {
                if (!actif) return;

                setErreurContributions(
                    error?.response?.data?.detail ??
                    "Impossible de charger vos contributions."
                );
            } finally {
                if (actif) setChargementContributions(false);
            }
        }

        async function chargerPortefeuille() {
            try {
                setChargementPortefeuille(true);
                setErreurPortefeuille("");

                const response = await walletAPI.getBalance();

                if (!actif) return;

                setPortefeuille(
                    response?.wallet ??
                    response?.portefeuille ??
                    response?.data ??
                    response
                );
            } catch (error) {
                if (!actif) return;

                setErreurPortefeuille(
                    error?.response?.data?.detail ??
                    "Impossible de charger votre portefeuille."
                );
            } finally {
                if (actif) setChargementPortefeuille(false);
            }
        }

        chargerContributions();
        chargerPortefeuille();

        return () => {
            actif = false;
        };
    }, []);

    const estConfirmee = (contribution) => {
        const statut = String(
            contribution?.status ??
            contribution?.statut ??
            ""
        ).toUpperCase();

        return ["PAID", "SUCCESS", "CONFIRMED", "CONFIRME"].includes(statut);
    };

    const confirmees = contributions.filter(estConfirmee);

    const total = confirmees.reduce(
        (somme, contribution) =>
            somme + nombre(
                contribution?.amount ??
                contribution?.montant
            ),
        0
    );

    const solde = nombre(
        portefeuille?.available_balance ??
        portefeuille?.available ??
        portefeuille?.solde_disponible ??
        portefeuille?.solde ??
        0
    );

    const enAttente = nombre(
        portefeuille?.pending_balance ??
        portefeuille?.pending ??
        portefeuille?.solde_en_attente ??
        portefeuille?.en_attente ??
        0
    );

    const kyc = String(
        user?.kyc ??
        user?.verification_status ??
        (user?.is_verified ? "verifie" : "non_requis")
    ).toLowerCase();

    const [ton, kycLabel] = KYC[kyc] ?? KYC.non_requis;

    const etapes = [
        {
            ok: ["verifie", "non_requis", "verified"].includes(kyc),
            texte: "Faire vérifier votre identité (KYC)",
            to: `${base}/profile`,
},

...(["creative", "organization", "organisation"].includes(role)
    ? [
        {
            ok: false,
            texte: "Structurer un projet avec un coach",
            to: `${base}/mentoring`,
        },
        {
            ok: false,
            texte: "Déposer un projet pour validation",
            to: "/projets/deposer",
        },
    ]
    : []),

...(role === "donor" || role === "investor"
    ? [
        {
            ok: confirmees.length > 0,
            texte: "Soutenir un premier projet",
            to: "/projects",
        },
    ]
    : []),

    {
        ok: Boolean(user?.deuxFacteurs ?? user?.two_factor_enabled),
        texte: "Activer la double vérification",
        to: `${base}/settings`,
    },
];

const progression = etapes.length
    ? Math.round(
        (etapes.filter((etape) => etape.ok).length / etapes.length) * 100
    )
    : 0;

const opportunites = [...OPPORTUNITES]
    .sort((a, b) => new Date(a.limite) - new Date(b.limite))
    .slice(0, 3);

const obtenirTitreProjet = (contribution) =>
    contribution?.project?.title ??
    contribution?.project?.name ??
    contribution?.projet?.titre ??
    contribution?.campaign?.title ??
    contribution?.campaign?.name ??
    "Projet soutenu";

const obtenirDateContribution = (contribution) =>
    contribution?.created_at ??
    contribution?.date ??
    contribution?.created ??
    null;

const obtenirMontant = (contribution) =>
    nombre(contribution?.amount ?? contribution?.montant);

const obtenirMoyenPaiement = (contribution) =>
    contribution?.payment_method ??
    contribution?.provider ??
    contribution?.moyen ??
    contribution?.payment?.provider ??
    "inconnu";

const obtenirStatut = (contribution) =>
    String(contribution?.status ?? contribution?.statut ?? "").toUpperCase();

const afficherDate = (date) =>
    date ? dateLongue(date) : "Date non renseignée";

return (
    <div className="max-w-6xl space-y-8">
        <header className="relative overflow-hidden rounded-2xl bg-slate-950 text-white">
            <img
                src={
                    role === "admin"
                        ? "/img/photos/banniere-admin.jpg"
                        : "/img/photos/banniere-tableau.jpg"
                }
                alt=""
                className="photo-fondu absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover md:block"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8">
                <div>
                    <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
                        Bonjour{" "}
                        {(
                            user?.first_name ??
                            user?.nom ??
                            user?.full_name ??
                            ""
                        ).split(" ")[0]}
                    </h1>

                    <p className="mt-1 text-slate-300">
                        {roleLabel(role)} · continuez à développer vos talents et vos projets.
                    </p>

                    <p className="mt-3">
                        <Badge ton={ton}>{kycLabel}</Badge>
                    </p>
                </div>

                <div className="w-full max-w-xs rounded-xl bg-white/10 p-4">
                    <p className="text-sm font-semibold">
                        Votre compte est prêt à {progression} %
                    </p>

                    <div
                        className="jauge mt-2"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progression}
                        aria-label={`Compte prêt à ${progression} %`}
                    >
                            <span
                                style={{
                                    width: `${Math.max(progression, 4)}%`,
                                }}
                            />
                    </div>

                    <p className="mt-2 text-xs text-slate-300">
                        {etapes.filter((etape) => etape.ok).length} étape(s)
                        sur {etapes.length} terminée(s)
                    </p>
                </div>
            </div>

            <div className="bande-wax" aria-hidden="true" />
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Carte
                titre="Soutiens confirmés"
                valeur={fcfa(total)}
                note={`${confirmees.length} contribution(s)`}
                chargement={chargementContributions}
            />

            <Carte
                titre="Solde disponible"
                valeur={fcfa(solde)}
                note={`${fcfa(enAttente)} en cours de sécurisation`}
                chargement={chargementPortefeuille}
            />

            <Carte
                titre="Rendez-vous de mentorat"
                valeur={rdv.length}
                note="à venir"
                chargement={false}
            />

            <Carte
                titre="Formations Academy"
                valeur={formations.length}
                note="recommandées pour vous"
                chargement={false}
            />
        </div>

        {erreurContributions && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                {erreurContributions}
            </p>
        )}

        {erreurPortefeuille && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                {erreurPortefeuille}
            </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
            <div className="space-y-8">
                <section
                    aria-labelledby="etapes-suivantes"
                    className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                    <h2 id="etapes-suivantes" className="text-xl font-bold">
                        Prochaines étapes
                    </h2>

                    <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                        {etapes.map((etape) => (
                            <li
                                key={etape.texte}
                                className="flex items-center justify-between gap-3 py-3"
                            >
                                    <span className="flex items-center gap-3">
                                        {etape.ok ? (
                                            <HiOutlineCheckCircle
                                                size={22}
                                                className="text-emerald-600"
                                                aria-label="Fait"
                                            />
                                        ) : (
                                            <HiOutlineExclamationCircle
                                                size={22}
                                                className="text-amber-500"
                                                aria-label="À faire"
                                            />
                                        )}

                                        <span
                                            className={
                                                etape.ok
                                                    ? "text-slate-500 line-through"
                                                    : "font-semibold"
                                            }
                                        >
                                            {etape.texte}
                                        </span>
                                    </span>

                                {!etape.ok && (
                                    <Link
                                        to={etape.to}
                                        className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300"
                                    >
                                        Commencer
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="dernieres">
                    <h2 id="dernieres" className="text-xl font-bold">
                        Dernières contributions
                    </h2>

                    {chargementContributions && (
                        <Squelette className="mt-4 h-24" />
                    )}

                    {!chargementContributions &&
                        contributions.length === 0 && (
                            <p className="mt-3 text-slate-600 dark:text-slate-300">
                                Aucune contribution pour le moment.{" "}
                                <Link
                                    to="/projects"
                                    className="font-semibold text-blue-700 underline dark:text-blue-300"
                                >
                                    Découvrir les projets
                                </Link>
                            </p>
                        )}

                    <ul className="mt-4 space-y-2">
                        {contributions.slice(0, 4).map((contribution) => {
                            const statut = obtenirStatut(contribution);
                            const confirmee = estConfirmee(contribution);

                            return (
                                <li
                                    key={contribution.id}
                                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
                                >
                                        <span>
                                            <strong>
                                                {obtenirTitreProjet(contribution)}
                                            </strong>

                                            <span className="block text-sm text-slate-500">
                                                {afficherDate(
                                                    obtenirDateContribution(contribution)
                                                )}
                                                {" · "}
                                                {providerLabel(
                                                    obtenirMoyenPaiement(contribution)
                                                )}
                                            </span>
                                        </span>

                                    <span className="flex items-center gap-3">
                                            <span className="chiffre font-bold">
                                                {fcfa(obtenirMontant(contribution))}
                                            </span>

                                            <Badge ton={confirmee ? "succes" : "soleil"}>
                                                {confirmee
                                                    ? "Confirmé"
                                                    : statut || "En attente"}
                                            </Badge>
                                        </span>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </div>

            <div className="space-y-6">
                <section
                    aria-labelledby="rdv-proches"
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                    <h2 id="rdv-proches" className="font-bold">
                        Mes prochains rendez-vous
                    </h2>

                    {rdv.length === 0 && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                            Aucun rendez-vous disponible.
                            {" "}
                            <Link
                                to={`${base}/mentoring`}
                                className="font-semibold text-blue-700 underline dark:text-blue-300"
                            >
                                Découvrir le mentorat
                            </Link>
                        </p>
                    )}

                    <ul className="mt-2 space-y-2">
                        {rdv.slice(0, 3).map((rendezVous) => (
                            <li key={rendezVous.id} className="text-sm">
                                <strong>
                                    {rendezVous.mentor ?? "Mentor"}
                                </strong>

                                <span className="block text-slate-500">
                                        {rendezVous.date
                                            ? dateHeure(rendezVous.date)
                                            : "Date à confirmer"}
                                    </span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section
                    aria-labelledby="formations-reco"
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                    <h2 id="formations-reco" className="font-bold">
                        Formations recommandées
                    </h2>

                    {formations.length === 0 && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                            Aucune formation chargée pour le moment.
                        </p>
                    )}

                    <ul className="mt-2 space-y-2">
                        {formations.slice(0, 3).map((formation) => (
                            <li key={formation.id} className="text-sm">
                                <strong>{formation.titre}</strong>
                                <span className="block text-slate-500">
                                        {formation.format ?? "Format à préciser"}
                                    {" · "}
                                    {formation.duree ?? "Durée à préciser"}
                                    </span>
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/training"
                        className="mt-3 inline-block text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300"
                    >
                        Voir l’Academy
                    </Link>
                </section>

                <section
                    aria-labelledby="opps-pour-vous"
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                    <h2 id="opps-pour-vous" className="font-bold">
                        Opportunités pour vous
                    </h2>

                    <ul className="mt-2 space-y-3">
                        {opportunites.map((opportunite) => (
                            <li key={opportunite.id}>
                                <Link
                                    to={`/opportunities/${opportunite.id}`}
                                    className="block text-sm hover:underline"
                                >
                                    <strong>{opportunite.titre}</strong>

                                    <span className="block text-slate-500">
                                            Limite : {jourCourt(opportunite.limite)}
                                        {" · "}
                                        J-{joursRestants(opportunite.limite)}
                                        </span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/opportunities"
                        className="mt-3 inline-block text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300"
                    >
                        Toutes les opportunités
                    </Link>
                </section>
            </div>
        </div>

        {["creative", "organization", "organisation"].includes(role) && (
            <Button to={`${base}/projects`}>
                Gérer mes projets
            </Button>
        )}
    </div>
);
}
