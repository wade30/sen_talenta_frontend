
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiOutlineCheckCircle } from 'react-icons/hi';
import { useQuery } from '@tanstack/react-query';

import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import BandeauPilote from '../../components/ui/BandeauPilote.jsx';

import { FEATURES } from '@/config/features.js';

import {
    PROVIDERS,
    MONTANTS_RAPIDES,
    MONTANT_MIN,
    MONTANT_MAX,
    TEL_SN,
    providerLabel,
} from '@/config/payments.js';

import { fcfa, dateHeure } from '@/lib/format.js';
import { getApiError } from '@/services/api/api.js';
import { donationAPI, paymentAPI } from '@/services/api/services.js';
import { getPublicProject } from '@/services/publicProjects.js';

const STATUTS_SUCCES = [
    'paid',
    'success',
    'successful',
    'succeeded',
    'confirme',
    'confirmé',
    'paid',
];

const STATUTS_ECHEC = [
    'failed',
    'failure',
    'echec',
    'échec',
    'échoué',
    'annule',
    'annulé',
    'cancelled',
    'canceled',
    'refused',
    'refuse',
    'refusé',
    'rejected',
];

function normaliserStatut(statut) {
    return String(statut ?? '').trim().toLowerCase();
}

function paiementConfirme(statut) {
    return STATUTS_SUCCES.includes(normaliserStatut(statut));
}

function paiementEchoue(statut) {
    return STATUTS_ECHEC.includes(normaliserStatut(statut));
}

function extraireErreur(error) {
    return getApiError(error);
}

export default function Contributions() {
    const { id } = useParams();
    const projetQuery = useQuery({
        queryKey: ['projet-public', id],
        queryFn: () => getPublicProject(id),
        enabled: Boolean(id),
    });
    const projet = projetQuery.data;
    const identifiantProjet = projet?.id || id;

    const paiementReelActif = FEATURES.collecteReelle === true;

    // État local du formulaire : aucun hook personnalisé nécessaire.
    const [montant, setMontant] = useState(
        MONTANTS_RAPIDES[0] ?? MONTANT_MIN,
    );
    const [moyenId, setMoyenId] = useState('');
    const [telephone, setTelephone] = useState('');

    const [erreurs, setErreurs] = useState({});
    const [envoi, setEnvoi] = useState(false);
    const [tx, setTx] = useState(null);
    const [expirationSuivi, setExpirationSuivi] = useState(false);

    const minuteur = useRef(null);
    const essaisRef = useRef(0);
    const actifRef = useRef(true);

    const collecteReelleActive = paiementReelActif;

    const moyen = PROVIDERS.find(
        (provider) => provider.id === moyenId,
    );

    // Nettoyage du suivi à la sortie de la page.
    useEffect(() => {
        actifRef.current = true;

        return () => {
            actifRef.current = false;

            if (minuteur.current) {
                clearInterval(minuteur.current);
                minuteur.current = null;
            }
        };
    }, []);

    const arreterSuivi = useCallback(() => {
        if (minuteur.current) {
            clearInterval(minuteur.current);
            minuteur.current = null;
        }
    }, []);

    // Validation du formulaire.
    const valider = () => {
        const nouvellesErreurs = {};
        const valeurMontant = Number(montant);

        if (
            montant === '' ||
            !Number.isFinite(valeurMontant) ||
            valeurMontant < MONTANT_MIN ||
            valeurMontant > MONTANT_MAX
        ) {
            nouvellesErreurs.montant =
                `Le montant doit être compris entre ${fcfa(MONTANT_MIN)} et ${fcfa(MONTANT_MAX)}.`;
        }

        if (!moyenId) {
            nouvellesErreurs.moyen =
                'Veuillez sélectionner un moyen de paiement.';
        }

        if (
            moyen?.telephone &&
            !TEL_SN.test(String(telephone).trim())
        ) {
            nouvellesErreurs.telephone =
                'Numéro sénégalais attendu, ex. 77 123 45 67.';
        }

        setErreurs(nouvellesErreurs);

        return Object.keys(nouvellesErreurs).length === 0;
    };

    // Vérification périodique du statut auprès du backend.
    const suivre = useCallback(
        (paymentId) => {
            arreterSuivi();
            essaisRef.current = 0;
            setExpirationSuivi(false);

            minuteur.current = setInterval(async () => {
                essaisRef.current += 1;

                try {
                    const reponse = await paymentAPI.getStatus(paymentId);
                    const statut = reponse?.data ?? reponse;
                    const statutPaiement = statut?.status ?? statut?.statut;

                    if (!actifRef.current) return;

                    setTx((precedent) => ({
                        ...precedent,
                        ...statut,
                        paymentId,
                        statut: statutPaiement,
                        reference: statut?.reference || precedent?.reference,
                    }));

                    if (
                        paiementConfirme(statutPaiement) ||
                        paiementEchoue(statutPaiement)
                    ) {
                        arreterSuivi();
                        return;
                    }

                    // 40 vérifications espacées de 1,5 seconde environ.
                    if (essaisRef.current >= 40) {
                        arreterSuivi();
                        setExpirationSuivi(true);
                    }
                } catch {
                    if (!actifRef.current) return;

                    arreterSuivi();

                    setErreurs((precedentes) => ({
                        ...precedentes,
                        suivi:
                            'Impossible de vérifier le statut du paiement. Consultez votre historique de transactions avant toute nouvelle tentative.',
                    }));
                }
            }, 1500);
        },
        [arreterSuivi],
    );

    // Initiation du paiement.
    const payer = async (event) => {
        event.preventDefault();

        setErreurs({});

        if (!projet) return;

        if (!valider()) return;

        const campaignId = projet.campaignId;

        if (
            typeof campaignId !== 'string' ||
            !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(campaignId)
        ) {
            setErreurs({
                global:
                    'Ce projet de démonstration n’est pas associé à une campagne active. Aucune contribution n’a été créée.',
            });
            return;
        }

        // La collecte réelle doit passer par le backend et la passerelle
        // de paiement (PayDunya / Stripe / mobile money) ; aucun faux
        // mode simulation n'est autorisé en production.
        if (!collecteReelleActive) {
            setErreurs({
                global:
                    'La collecte réelle est actuellement désactivée. Activez VITE_COLLECTE_REELLE=true pour lancer un paiement réel.',
            });
            return;
        }

        setEnvoi(true);

        try {
            const contributionPayload = {
                campaign: campaignId,
                amount: Number(montant),
                currency: 'XOF',
                is_anonymous: false,
                display_name: '',
                message: '',
            };

            const contributionResponse = await donationAPI.create(contributionPayload);
            const contributionId = contributionResponse?.id ?? contributionResponse?.data?.id ?? null;

            if (!contributionId) {
                throw new Error('Impossible de créer la contribution avant le paiement.');
            }

            const paymentCreated = await paymentAPI.create({
                contribution: contributionId,
                provider: moyenId,
                payment_method: moyenId,
                customer_phone: String(telephone).trim(),
                customer_email: '',
                description: `Contribution ${projet.titre}`,
            });

            const paymentId = paymentCreated?.id ?? paymentCreated?.payment?.id ?? null;

            if (!paymentId) {
                throw new Error('Le paiement n’a pas été créé côté backend.');
            }

            const reponse = await paymentAPI.initiate({
                payment_id: paymentId,
                provider: moyenId,
                payment_method: moyenId,
                customer_phone: String(telephone).trim(),
                customer_email: '',
            });

            const resultat = reponse?.payment ?? reponse?.data ?? reponse;
            const reference =
                resultat?.reference ??
                resultat?.payment?.reference ??
                paymentId;

            if (!reference) {
                throw new Error(
                    'Le service de paiement n’a pas retourné de référence.',
                );
            }

            setTx({
                reference,
                paymentId,
                statut: resultat?.status ?? 'pending',
                ...resultat,
            });

            suivre(paymentId);
        } catch (error) {
            const donnees = error?.response?.data;
            const erreursChamps = donnees?.errors ?? {};

            setErreurs({
                global: extraireErreur(error),
                ...(typeof erreursChamps === 'object'
                    ? erreursChamps
                    : {}),
            });
        } finally {
            setEnvoi(false);
        }
    };

    const reinitialiserTentative = () => {
        arreterSuivi();
        setTx(null);
        setExpirationSuivi(false);
        setErreurs({});
    };

    if (projetQuery.isLoading) {
        return (
            <main className="px-4 py-16 text-center" role="status">
                Chargement du projet…
            </main>
        );
    }

    if (!projet) {
        return (
            <main className="px-4 py-16 text-center">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Projet introuvable
                </h1>

                <p className="mt-3 text-slate-600 dark:text-slate-300">
                    {projetQuery.isError
                        ? getApiError(projetQuery.error)
                        : 'Le projet demandé n’existe pas ou n’est pas encore publié.'}
                </p>

                <div className="mt-6">
                    <Button to="/projects">
                        Retour aux projets
                    </Button>
                </div>
            </main>
        );
    }

    // Écran de suivi de transaction.
    if (tx) {
        const confirme = paiementConfirme(tx.statut);
        const echoue = paiementEchoue(tx.statut);

        return (
            <main
                className="mx-auto max-w-xl px-4 py-16 text-center"
                role="status"
                aria-live="polite"
            >
                {confirme ? (
                    <HiOutlineCheckCircle
                        size={56}
                        className="mx-auto text-emerald-600"
                        aria-hidden="true"
                    />
                ) : echoue ? (
                    <div
                        className="mx-auto flex size-14 items-center justify-center rounded-full bg-rose-100 text-rose-700"
                        aria-hidden="true"
                    >
                        <span className="text-2xl font-bold">!</span>
                    </div>
                ) : (
                    <div
                        className="mx-auto size-12 animate-spin rounded-full border-4 border-blue-700 border-t-transparent"
                        aria-hidden="true"
                    />
                )}

                <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white">
                    {confirme
                        ? 'Merci pour votre soutien'
                        : echoue
                            ? 'Paiement non confirmé'
                            : expirationSuivi
                                ? 'Confirmation toujours attendue'
                                : 'En attente de confirmation'}
                </h1>

                <p className="mt-3 text-slate-600 dark:text-slate-300">
                    {confirme ? (
                        <>
                            Votre contribution de{' '}
                            <strong>{fcfa(Number(montant))}</strong> au projet
                            {' « '}
                            {projet.titre}
                            {' » '}a été confirmée par le service de paiement.
                        </>
                    ) : echoue ? (
                        'Le paiement a échoué ou a été annulé. Vérifiez son statut avant de tenter un nouveau paiement.'
                    ) : expirationSuivi ? (
                        'La vérification automatique est terminée, mais le statut final n’a pas été obtenu. Consultez votre historique avant de réessayer.'
                    ) : (
                        <>
                            {moyen?.telephone
                                ? `Validez la demande sur votre téléphone (${providerLabel(moyenId)}).`
                                : 'Suivez les instructions du prestataire de paiement.'}{' '}
                            Cette page vérifie le statut de la transaction.
                        </>
                    )}
                </p>

                {tx.reference && (
                    <p className="mt-4 text-sm text-slate-500">
                        Référence :{' '}
                        <span className="font-bold">{tx.reference}</span>
                        {tx.date ? ` · ${dateHeure(tx.date)}` : ''}
                    </p>
                )}

                {(erreurs.suivi || erreurs.global) && (
                    <p className="mt-4 text-sm text-rose-700" role="alert">
                        {erreurs.suivi || erreurs.global}
                    </p>
                )}

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button to={`/projects/${identifiantProjet}`}>
                        Revenir au projet
                    </Button>

                    {(echoue || expirationSuivi) && (
                        <Button
                            type="button"
                            variante="contour"
                            onClick={reinitialiserTentative}
                        >
                            Retour au formulaire
                        </Button>
                    )}

                    {confirme && (
                        <Button to="/dashboard" variante="contour">
                            Mon tableau de bord
                        </Button>
                    )}
                </div>
            </main>
        );
    }

    // Formulaire de contribution.
    return (
        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
            <nav className="text-sm text-slate-500">
                <Link
                    to={`/projects/${identifiantProjet}`}
                    className="hover:underline"
                >
                    ← {projet.titre}
                </Link>
            </nav>

            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                Soutenir ce projet
            </h1>

            <p className="mt-2 text-slate-600 dark:text-slate-300">
                Choisissez le montant et le moyen de paiement souhaités.
            </p>

            <BandeauPilote className="mt-5" />

            {!collecteReelleActive && (
                <div
                    className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                    role="status"
                >
                    <strong>Collecte réelle désactivée.</strong>{' '}
                    Activez la variable <code>VITE_COLLECTE_REELLE=true</code> pour
                    autoriser les paiements réels via la passerelle officielle.
                </div>
            )}

            {!projet.campaignId && (
                <p
                    className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                    role="status"
                >
                    Aucune campagne active n’est associée à ce projet. Vous pourrez contribuer après sa validation et son activation.
                </p>
            )}

            <form
                onSubmit={payer}
                noValidate
                className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]"
            >
                <div className="space-y-8">
                    {erreurs.global && (
                        <p
                            role="alert"
                            className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm font-medium text-rose-900"
                        >
                            {erreurs.global}
                        </p>
                    )}

                    <fieldset>
                        <legend className="text-lg font-bold text-slate-900 dark:text-white">
                            Montant de la contribution
                        </legend>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {MONTANTS_RAPIDES.map((valeur) => {
                                const selectionne = Number(montant) === valeur;

                                return (
                                    <button
                                        type="button"
                                        key={valeur}
                                        aria-pressed={selectionne}
                                        onClick={() => {
                                            setMontant(valeur);

                                            setErreurs((precedentes) => ({
                                                ...precedentes,
                                                montant: undefined,
                                            }));
                                        }}
                                        className={`rounded-xl border px-4 py-3 font-bold transition ${
                                            selectionne
                                                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-400 dark:bg-blue-400 dark:text-slate-950'
                                                : 'border-slate-300 text-slate-800 hover:border-blue-600 dark:border-slate-600 dark:text-slate-100'
                                        }`}
                                    >
                                        {fcfa(valeur)}
                                    </button>
                                );
                            })}
                        </div>

                        <Field
                            className="mt-4"
                            label="Autre montant (FCFA)"
                            type="number"
                            inputMode="numeric"
                            min={MONTANT_MIN}
                            max={MONTANT_MAX}
                            step={500}
                            value={montant}
                            onChange={(event) => {
                                setMontant(
                                    event.target.value === ''
                                        ? ''
                                        : Number(event.target.value),
                                );

                                setErreurs((precedentes) => ({
                                    ...precedentes,
                                    montant: undefined,
                                }));
                            }}
                            erreur={erreurs.montant}
                        />
                    </fieldset>

                    <fieldset>
                        <legend className="text-lg font-bold text-slate-900 dark:text-white">
                            Moyen de paiement
                        </legend>

                        {erreurs.moyen && (
                            <p className="mt-2 text-sm text-rose-700" role="alert">
                                {erreurs.moyen}
                            </p>
                        )}

                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            {PROVIDERS.map((provider) => (
                                <label
                                    key={provider.id}
                                    className="flex cursor-pointer flex-col rounded-xl border border-slate-300 p-4 transition hover:border-blue-500 has-[:checked]:border-blue-700 has-[:checked]:bg-blue-50 dark:border-slate-600 dark:has-[:checked]:border-blue-400 dark:has-[:checked]:bg-blue-950/40"
                                >
                  <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <input
                        type="radio"
                        name="moyen"
                        value={provider.id}
                        className="accent-blue-700"
                        checked={moyenId === provider.id}
                        onChange={() => {
                            setMoyenId(provider.id);
                            setTelephone('');

                            setErreurs((precedentes) => ({
                                ...precedentes,
                                moyen: undefined,
                                telephone: undefined,
                            }));
                        }}
                    />

                      {provider.label}
                  </span>

                                    <span className="mt-2 pl-6 text-sm text-slate-600 dark:text-slate-300">
                    {provider.aide}
                  </span>
                                </label>
                            ))}
                        </div>

                        {moyen?.telephone && (
                            <Field
                                className="mt-4"
                                label={`Numéro ${moyen.label}`}
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                placeholder="77 123 45 67"
                                value={telephone}
                                onChange={(event) => {
                                    setTelephone(event.target.value);

                                    setErreurs((precedentes) => ({
                                        ...precedentes,
                                        telephone: undefined,
                                    }));
                                }}
                                erreur={erreurs.telephone}
                            />
                        )}

                        {!moyen?.telephone && moyen && (
                            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                                Le prestataire vous indiquera son parcours de paiement
                                sécurisé. SEN TALENTA ne doit jamais stocker les données
                                complètes de votre carte bancaire.
                            </p>
                        )}
                    </fieldset>
                </div>

                <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-sm text-slate-500">
                        Récapitulatif
                    </p>

                    <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                        {fcfa(Number(montant) || 0)}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Pour « {projet.titre} »
                    </p>

                    <div className="border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
                        <p className="text-slate-500">Moyen choisi</p>
                        <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                            {moyen?.label || 'Aucun moyen sélectionné'}
                        </p>
                    </div>

                    <Button
                        type="submit"
                        variante="soleil"
                        taille="lg"
                        className="w-full"
                        chargement={envoi}
                        disabled={envoi || !projet.campaignId}
                    >
                        {collecteReelleActive
                            ? 'Confirmer et payer'
                            : 'Paiements désactivés'}
                    </Button>

                    <p className="text-xs leading-5 text-slate-500">
                        {collecteReelleActive
                            ? 'La contribution est confirmée uniquement après vérification du statut communiqué par la passerelle de paiement.'
                            : 'La collecte réelle est désactivée. Activez la configuration de paiement pour lancer un prélèvement réel.'}
                    </p>
                </aside>
            </form>
        </main>
    );
}
