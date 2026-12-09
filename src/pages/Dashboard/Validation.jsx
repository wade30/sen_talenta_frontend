import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getApiError } from "@/services/api/api.js";
import { projectHolderAPI } from "@/services/api/services.js";

const INITIAL_VALUES = {
    company_name: "",
    legal_form: "INDIVIDUAL",
    sector: "",
    biography: "",
    ninea: "",
    rccm: "",
    address: "",
    city: "",
};

const LEGAL_FORMS = [
    ["INDIVIDUAL", "Entreprise individuelle / Particulier"],
    ["SARL", "SARL / SUARL"],
    ["SA", "Société anonyme"],
    ["GIE", "Groupement d’intérêt économique"],
    ["ASSOCIATION", "Association / ONG"],
    ["COOPERATIVE", "Coopérative"],
    ["OTHER", "Autre"],
];

const STATUS_LABELS = {
    UNSUBMITTED: "Non soumis",
    PENDING: "En cours de vérification",
    VERIFIED: "Vérifié",
    REJECTED: "À corriger",
};

const FIELD_CLASS =
    "mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white";

function profileValues(profile) {
    return Object.fromEntries(
        Object.keys(INITIAL_VALUES).map((field) => [
            field,
            profile?.[field] ?? INITIAL_VALUES[field],
        ]),
    );
}

function getProfile(response) {
    return response?.profile ?? response?.data?.profile ?? response?.data ?? response;
}

export default function Validation() {
    const [profile, setProfile] = useState(null);
    const [values, setValues] = useState(INITIAL_VALUES);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        let active = true;

        projectHolderAPI.getMe()
            .then((response) => {
                if (!active) return;
                const currentProfile = getProfile(response);
                setProfile(currentProfile);
                setValues(profileValues(currentProfile));
            })
            .catch((loadError) => {
                if (!active) return;

                if (
                    loadError?.response?.status === 404 &&
                    loadError?.response?.data?.profile_exists === false
                ) {
                    setProfile(null);
                    return;
                }

                setError(getApiError(loadError));
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const updateField = (event) => {
        const { name, value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setError("");
        setMessage("");
    };

    const saveProfile = async () => {
        const payload = Object.fromEntries(
            Object.entries(values).map(([field, value]) => [
                field,
                value.trim(),
            ]),
        );

        const response = profile
            ? await projectHolderAPI.update(payload)
            : await projectHolderAPI.create(payload);
        const savedProfile = getProfile(response);

        if (!savedProfile?.id) {
            throw new Error("Le serveur n’a pas confirmé l’enregistrement du profil.");
        }

        setProfile(savedProfile);
        setValues(profileValues(savedProfile));
        return savedProfile;
    };

    const handleSave = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");
        setIsSaving(true);

        try {
            await saveProfile();
            setMessage("Les informations de votre profil ont été enregistrées.");
        } catch (saveError) {
            setError(getApiError(saveError));
        } finally {
            setIsSaving(false);
        }
    };

    const handleSubmitForReview = async () => {
        setError("");
        setMessage("");
        setIsSaving(true);

        try {
            await saveProfile();
            const response = await projectHolderAPI.submitVerification({});
            const submittedProfile = getProfile(response);
            setProfile(submittedProfile);
            setValues(profileValues(submittedProfile));
            setMessage(
                response?.message ??
                "Votre dossier a été soumis pour vérification.",
            );
        } catch (submitError) {
            setError(getApiError(submitError));
        } finally {
            setIsSaving(false);
        }
    };

    const status = String(profile?.verification_status || "UNSUBMITTED").toUpperCase();
    const isPending = status === "PENDING";
    const isVerified = status === "VERIFIED";

    if (isLoading) {
        return (
            <div className="grid min-h-64 place-items-center" role="status">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    Chargement de votre dossier...
                </p>
            </div>
        );
    }

    return (
        <main className="mx-auto max-w-3xl space-y-6">
            <header>
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    Espace porteur
                </p>
                <h1 className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                    Vérification du profil
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Complétez les informations de votre structure, puis soumettez
                    votre dossier à l’équipe SEN TALENTA.
                </p>
            </header>

            {error && (
                <p
                    role="alert"
                    className="whitespace-pre-line rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800"
                >
                    {error}
                </p>
            )}

            {message && (
                <p
                    role="status"
                    className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-800"
                >
                    {message}
                </p>
            )}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Dossier du porteur
                        </h2>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                            Statut : {STATUS_LABELS[status] || status}
                        </p>
                    </div>
                    {profile?.rejection_reason && (
                        <p className="w-full rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                            Motif de retour : {profile.rejection_reason}
                        </p>
                    )}
                </div>

                {isPending && (
                    <p className="mb-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                        Votre dossier est en cours d’examen. Vous pourrez déposer
                        une nouvelle demande si l’équipe vous le retourne pour correction.
                    </p>
                )}

                {isVerified && (
                    <p className="mb-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                        Votre profil est vérifié.
                        {profile?.can_launch_campaign
                            ? " Vous pouvez créer une campagne depuis vos projets approuvés."
                            : " Contactez l’équipe si vous avez besoin d’aide pour accéder aux campagnes."}
                    </p>
                )}

                <form onSubmit={handleSave} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Nom de la structure ou du porteur
                            <input
                                name="company_name"
                                value={values.company_name}
                                onChange={updateField}
                                required
                                maxLength={255}
                                disabled={isSaving || isVerified}
                                className={FIELD_CLASS}
                            />
                        </label>

                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Forme juridique
                            <select
                                name="legal_form"
                                value={values.legal_form}
                                onChange={updateField}
                                disabled={isSaving || isVerified}
                                className={FIELD_CLASS}
                            >
                                {LEGAL_FORMS.map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Secteur d’activité
                            <input
                                name="sector"
                                value={values.sector}
                                onChange={updateField}
                                maxLength={150}
                                disabled={isSaving}
                                className={FIELD_CLASS}
                            />
                        </label>

                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Ville
                            <input
                                name="city"
                                value={values.city}
                                onChange={updateField}
                                maxLength={100}
                                disabled={isSaving}
                                className={FIELD_CLASS}
                            />
                        </label>

                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            NINEA (facultatif)
                            <input
                                name="ninea"
                                value={values.ninea}
                                onChange={updateField}
                                maxLength={50}
                                disabled={isSaving || isVerified}
                                className={FIELD_CLASS}
                            />
                        </label>

                        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                            RCCM (facultatif)
                            <input
                                name="rccm"
                                value={values.rccm}
                                onChange={updateField}
                                maxLength={50}
                                disabled={isSaving || isVerified}
                                className={FIELD_CLASS}
                            />
                        </label>
                    </div>

                    <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                        Adresse
                        <input
                            name="address"
                            value={values.address}
                            onChange={updateField}
                            maxLength={255}
                            disabled={isSaving}
                            className={FIELD_CLASS}
                        />
                    </label>

                    <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                        Présentation du porteur ou de la structure
                        <textarea
                            name="biography"
                            value={values.biography}
                            onChange={updateField}
                            rows={5}
                            disabled={isSaving}
                            className={FIELD_CLASS}
                        />
                    </label>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="submit"
                            disabled={isSaving || isVerified}
                            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                        >
                            Enregistrer les informations
                        </button>
                        {!isPending && !isVerified && (
                            <button
                                type="button"
                                onClick={handleSubmitForReview}
                                disabled={isSaving || !values.company_name.trim()}
                                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSaving
                                    ? "Envoi en cours..."
                                    : "Soumettre à la vérification"}
                            </button>
                        )}
                    </div>
                </form>

                <p className="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Cette page permet de soumettre les informations du profil.
                    Le dépôt de pièces justificatives n’est pas encore disponible.
                </p>
            </section>

            <Link
                to="/dashboard/creative/projects"
                className="inline-flex text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300"
            >
                Retour à mes projets
            </Link>
        </main>
    );
}