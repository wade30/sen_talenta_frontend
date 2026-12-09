import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Button from "../../../components/ui/Button.jsx";
import Field from "../../../components/ui/Field.jsx";
import OtpInput from "../../../components/ui/OtpInput.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import Squelette from "../../../components/ui/Squelette.jsx";

import { PROVIDERS, TEL_SN } from "@/config/payments.js";
import { fcfa, dateHeure } from "@/lib/format.js";

export default function Wallet({
                                   data = {},
                                   isLoading = false,
                                   retrait,
                                   USE_MOCK = false,
                                   CODE_OTP_DEMO = "123456",
                               }) {
    const [etape, setEtape] = useState("formulaire");
    const [demande, setDemande] = useState(null);
    const [code, setCode] = useState("");
    const [erreurCode, setErreurCode] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: { moyen: "wave" },
    });

    const mobile = PROVIDERS.filter((provider) => provider.type === "mobile");
    const mouvements = Array.isArray(data?.mouvements) ? data.mouvements : [];

    const preparer = handleSubmit((values) => {
        setDemande({
            ...values,
            montant: Number(values.montant),
        });
        setCode("");
        setErreurCode("");
        setEtape("code");
    });

    const confirmer = async () => {
        if (!retrait?.mutateAsync) {
            setErreurCode("Le service de retrait n'est pas configuré.");
            return;
        }

        if (!demande || code.length !== 6) {
            setErreurCode("Saisissez le code à 6 chiffres.");
            return;
        }

        setErreurCode("");

        try {
            await retrait.mutateAsync({ ...demande, code });
            toast.success("Retrait enregistré.");
            reset();
            setEtape("formulaire");
            setDemande(null);
        } catch (error) {
            setErreurCode(
                error?.fieldErrors?.code ??
                error?.message ??
                "Impossible de confirmer le retrait."
            );
        }
    };

    return (
        <div className="max-w-4xl space-y-8">
            <header>
                <h1 className="text-3xl font-extrabold">Portefeuille</h1>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                    Les fonds sont libérés par jalons, puis disponibles au retrait.
                </p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-6 text-white">
                    <p className="text-slate-300">Disponible</p>
                    {isLoading ? (
                        <Squelette className="mt-2 h-10 w-48 !bg-slate-700" />
                    ) : (
                        <p className="chiffre mt-1 text-4xl font-extrabold">
                            {fcfa(data?.solde ?? 0)}
                        </p>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                    <p className="text-slate-500">En cours de sécurisation</p>
                    <p className="chiffre mt-1 text-4xl font-extrabold">
                        {fcfa(data?.enAttente ?? 0)}
                    </p>
                </div>
            </div>

            <section
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                aria-labelledby="retrait"
            >
                <h2 id="retrait" className="text-xl font-bold">
                    Demander un retrait
                </h2>

                {etape === "formulaire" ? (
                    <form
                        onSubmit={preparer}
                        noValidate
                        className="mt-4 grid gap-4 sm:grid-cols-3"
                    >
                        <Field
                            label="Montant (FCFA)"
                            type="number"
                            inputMode="numeric"
                            erreur={errors.montant?.message}
                            {...register("montant", {
                                required: "Indiquez un montant.",
                                min: {
                                    value: 1000,
                                    message: "Minimum 1 000 FCFA.",
                                },
                                max: {
                                    value: data?.solde ?? 0,
                                    message: "Montant supérieur au solde disponible.",
                                },
                            })}
                        />

                        <Field label="Vers" as="select" {...register("moyen")}>
                            {mobile.map((provider) => (
                                <option key={provider.id} value={provider.id}>
                                    {provider.label}
                                </option>
                            ))}
                        </Field>

                        <Field
                            label="Numéro"
                            type="tel"
                            inputMode="tel"
                            placeholder="77 123 45 67"
                            erreur={errors.telephone?.message}
                            {...register("telephone", {
                                required: "Numéro requis.",
                                validate: (telephone) =>
                                    TEL_SN.test(telephone) ||
                                    "Numéro sénégalais attendu.",
                            })}
                        />

                        <div className="sm:col-span-3">
                            <Button type="submit">Continuer</Button>
                        </div>
                    </form>
                ) : (
                    <div className="mt-4 space-y-5">
                        <p>
                            Retrait de{" "}
                            <strong className="chiffre">
                                {fcfa(demande?.montant ?? 0)}
                            </strong>{" "}
                            vers {demande?.telephone}. Par sécurité, saisissez
                            votre code à 6 chiffres.
                        </p>

                        <OtpInput
                            valeur={code}
                            onChange={setCode}
                            erreur={erreurCode}
                        />

                        {USE_MOCK && (
                            <p className="text-center text-sm text-slate-500">
                                Démonstration : code {CODE_OTP_DEMO}
                            </p>
                        )}

                        <div className="flex gap-3">
                            <Button
                                onClick={confirmer}
                                chargement={Boolean(retrait?.isPending)}
                                disabled={code.length !== 6}
                            >
                                Confirmer le retrait
                            </Button>

                            <Button
                                variante="contour"
                                onClick={() => {
                                    setEtape("formulaire");
                                    setErreurCode("");
                                }}
                            >
                                Modifier
                            </Button>
                        </div>
                    </div>
                )}
            </section>

            <section aria-labelledby="mouvements">
                <h2 id="mouvements" className="text-xl font-bold">
                    Mouvements
                </h2>

                <ul className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {mouvements.map((mouvement) => (
                        <li
                            key={mouvement.id}
                            className="flex flex-wrap items-center justify-between gap-2 p-4"
                        >
                            <span>
                                <span className="font-semibold">
                                    {mouvement.libelle}
                                </span>
                                <span className="block text-sm text-slate-500">
                                    {dateHeure(mouvement.date)}
                                </span>
                            </span>

                            <span className="flex items-center gap-2">
                                <span
                                    className={`chiffre font-bold ${
                                        mouvement.type === "debit"
                                            ? "text-rose-700 dark:text-rose-300"
                                            : "text-emerald-700 dark:text-emerald-300"
                                    }`}
                                >
                                    {mouvement.type === "debit" ? "−" : "+"}
                                    {fcfa(mouvement.montant)}
                                </span>

                                {mouvement.statut === "en_attente" && (
                                    <Badge ton="soleil">En attente</Badge>
                                )}
                            </span>
                        </li>
                    ))}

                    {!isLoading && mouvements.length === 0 && (
                        <li className="p-4 text-sm text-slate-500">
                            Aucun mouvement pour le moment.
                        </li>
                    )}
                </ul>
            </section>
        </div>
    );
}