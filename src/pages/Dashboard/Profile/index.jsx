
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import Field from "../../../components/ui/Field.jsx";

import { useAuth } from "@/services/hooks/useAuth.js";
import { ROLES } from "@/config/roles.js";
import { TEL_SN } from "@/config/payments.js";
import { authAPI } from "@/services/api/services.js";

import {
    nettoyerTexte,
    masquerEmail,
} from "@/lib/security.js";

const ETATS_KYC = {
    verifie: ["succes", "Vérifié"],
    non_verifie: ["alerte", "Non vérifié"],
};

function normaliserProfil(response) {
    return response?.user ?? response?.data?.user ?? response?.data ?? response;
}

function separerNom(user) {
    const nomComplet = String(
        user?.full_name ?? user?.nom_complet ?? user?.nom ?? ""
    ).trim();
    const morceaux = nomComplet.split(/\s+/).filter(Boolean);
    const firstName = user?.first_name ?? user?.prenom ?? morceaux[0] ?? "";
    const lastName = user?.last_name ?? user?.nom_famille ?? morceaux.slice(1).join(" ");

    return {
        first_name: firstName,
        last_name: lastName,
    };
}

export default function Profile() {
    const { user, role, updateUser } = useAuth();

    const [profil, setProfil] = useState(user ?? null);
    const [chargement, setChargement] = useState(true);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isDirty },
    } = useForm({
        defaultValues: {
            first_name: "",
            last_name: "",
            phone: "",
            address: "",
            city: "",
            country: "",
            bio: "",
        },
    });

    useEffect(() => {
        let actif = true;

        async function chargerProfil() {
            setChargement(true);

            try {
                const response = await authAPI.getProfile();
                const donnees = normaliserProfil(response);

                if (!actif) return;

                setProfil(donnees);

                reset({
                    ...separerNom(donnees),
                    phone: donnees?.phone ?? donnees?.telephone ?? "",
                    address: donnees?.address ?? donnees?.adresse ?? "",
                    city: donnees?.city ?? donnees?.ville ?? "",
                    country: donnees?.country ?? donnees?.pays ?? "",
                    bio: donnees?.bio ?? donnees?.biography ?? "",
                });
            } catch (error) {
                if (!actif) return;

                toast.error(
                    error?.response?.data?.detail ??
                    "Impossible de charger votre profil."
                );
            } finally {
                if (actif) setChargement(false);
            }
        }

        chargerProfil();

        return () => {
            actif = false;
        };
    }, [reset]);

    const roleKey = role ?? profil?.account_type;
    const roleLabel =
        ROLES?.[roleKey]?.label ??
        profil?.account_type_display ??
        profil?.account_type ??
        "Utilisateur";

    const kycVerifie = Boolean(
        profil?.is_verified ?? profil?.isVerified
    );

    const [ton, libelle] = kycVerifie
        ? ETATS_KYC.verifie
        : ETATS_KYC.non_verifie;

    const enregistrer = handleSubmit(async (valeurs) => {
        const payload = {
            first_name: nettoyerTexte(valeurs.first_name),
            last_name: nettoyerTexte(valeurs.last_name),
            phone: valeurs.phone.trim(),
            address: nettoyerTexte(valeurs.address),
            city: nettoyerTexte(valeurs.city),
            country: nettoyerTexte(valeurs.country),
            bio: nettoyerTexte(valeurs.bio),
        };

        if (payload.phone && !TEL_SN.test(payload.phone)) {
            toast.error("Veuillez saisir un numéro sénégalais valide.");
            return;
        }

        try {
            const response = await authAPI.updateProfile(payload);
            const donnees = normaliserProfil(response);

            setProfil(donnees);
            updateUser(donnees);

            reset({
                ...separerNom(donnees),
                phone: donnees?.phone ?? donnees?.telephone ?? payload.phone,
                address: donnees?.address ?? donnees?.adresse ?? payload.address,
                city: donnees?.city ?? donnees?.ville ?? payload.city,
                country: donnees?.country ?? donnees?.pays ?? payload.country,
                bio: donnees?.bio ?? donnees?.biography ?? payload.bio,
            });

            toast.success(
                response?.message ?? "Profil mis à jour avec succès."
            );
        } catch (error) {
            const data = error?.response?.data;

            if (data && typeof data === "object") {
                const messages = Object.entries(data)
                    .map(([champ, message]) => {
                        const detail = Array.isArray(message)
                            ? message.join(" ")
                            : typeof message === "string"
                                ? message
                                : "";

                        return detail ? `${champ} : ${detail}` : "";
                    })
                    .filter(Boolean);

                toast.error(
                    messages.join(" | ") ||
                    "La mise à jour du profil a échoué."
                );
            } else {
                toast.error("Impossible de contacter le serveur.");
            }
        }
    });

    if (chargement) {
        return (
            <div
                className="flex min-h-64 items-center justify-center"
                role="status"
            >
                <p className="text-slate-600 dark:text-slate-300">
                    Chargement de votre profil...
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <header>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    Mon profil
                </h1>

                <p className="mt-2 text-slate-600 dark:text-slate-300">
                    {roleLabel}
                    {profil?.email && (
                        <> · {masquerEmail(profil.email)}</>
                    )}
                </p>
            </header>

            <form
                onSubmit={enregistrer}
                noValidate
                className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Informations personnelles
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                        label="Prénom"
                        erreur={errors.first_name?.message}
                        {...register("first_name", {
                            required: "Le prénom est obligatoire.",
                            maxLength: {
                                value: 150,
                                message: "150 caractères maximum.",
                            },
                        })}
                    />

                    <Field
                        label="Nom"
                        erreur={errors.last_name?.message}
                        {...register("last_name", {
                            required: "Le nom est obligatoire.",
                            maxLength: {
                                value: 150,
                                message: "150 caractères maximum.",
                            },
                        })}
                    />
                </div>

                <Field
                    label="Téléphone"
                    type="tel"
                    inputMode="tel"
                    erreur={errors.phone?.message}
                    {...register("phone", {
                        validate: (value) =>
                            !value ||
                            TEL_SN.test(value) ||
                            "Veuillez saisir un numéro sénégalais valide.",
                    })}
                />

                <Field
                    label="Adresse"
                    {...register("address", {
                        maxLength: {
                            value: 255,
                            message: "255 caractères maximum.",
                        },
                    })}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                        label="Ville"
                        {...register("city", {
                            maxLength: {
                                value: 100,
                                message: "100 caractères maximum.",
                            },
                        })}
                    />

                    <Field
                        label="Pays"
                        {...register("country", {
                            maxLength: {
                                value: 100,
                                message: "100 caractères maximum.",
                            },
                        })}
                    />
                </div>

                <Field
                    label="À propos de moi"
                    as="textarea"
                    rows={4}
                    erreur={errors.bio?.message}
                    {...register("bio", {
                        maxLength: {
                            value: 500,
                            message: "500 caractères maximum.",
                        },
                    })}
                />

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Adresse e-mail
                    </p>

                    <p className="mt-1 font-medium text-slate-900 dark:text-white">
                        {profil?.email ?? "Non renseignée"}
                    </p>

                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        L’adresse e-mail est gérée par le compte et n’est pas
                        modifiable depuis ce formulaire.
                    </p>
                </div>

                <Button
                    type="submit"
                    chargement={isSubmitting}
                    disabled={!isDirty || isSubmitting}
                >
                    Enregistrer les modifications
                </Button>
            </form>

            <section
                aria-labelledby="verification-identite"
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2
                        id="verification-identite"
                        className="text-xl font-bold text-slate-900 dark:text-white"
                    >
                        Vérification du compte
                    </h2>

                    <Badge ton={ton}>{libelle}</Badge>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300">
                    Statut de vérification communiqué par le serveur.
                </p>

                {!kycVerifie && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Votre compte n'est pas encore vérifié. La procédure
                        de vérification dépend des fonctionnalités activées
                        par le backend.
                    </p>
                )}
            </section>
        </div>
    );
}
