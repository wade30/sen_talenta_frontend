import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiOutlineCheckCircle } from 'react-icons/hi';
import { useQuery } from '@tanstack/react-query';

import Button from '../../components/ui/Button.jsx';
import BandeauPilote from '../../components/ui/BandeauPilote.jsx';
import PaymentLogos from '../../components/ui/PaymentLogos.jsx';

import { FEATURES } from '@/config/features.js';

import {
    CARTES,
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

const LABEL =
    'mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--st-muted)]';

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

/** Légende de bloc : numéro mono + titre Fraunces. */
function Legende({ numero, children }) {
    return (
        <legend className="flex items-baseline gap-3 border-t border-[var(--st-line)] pt-5">
            <span className="st-num text-[var(--st-terra)]">{numero}</span>
            <span className="font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                {children}
            </span>
        </legend>
    );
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
    const [montant, setMontant] = useState(MONTANTS_RAPIDES[0] ?? MONTANT_MIN);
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

    const moyen = PROVIDERS.find((provider) => provider.id === moyenId);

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
            nouvellesErreurs.montant = `Le montant doit être compris entre ${fcfa(
                MONTANT_MIN
            )} et ${fcfa(MONTANT_MAX)}.`;
        }

        if (!moyenId) {
            nouvellesErreurs.moyen = 'Veuillez sélectionner un moyen de paiement.';
        }

        if (moyen?.telephone && !TEL_SN.test(String(telephone).trim())) {
            nouvellesErreurs.telephone = 'Numéro sénégalais attendu, ex. 77 123 45 67.';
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
                        suivi: 'Impossible de vérifier le statut du paiement. Consultez votre historique de transactions avant toute nouvelle tentative.',
                    }));
                }
            }, 1500);
        },
        [arreterSuivi]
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
            !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
                campaignId
            )
        ) {
            setErreurs({
                global:
                    'Ce projet n’est pas associé à une campagne active. Aucune contribution n’a été créée.',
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
            const contributionId =
                contributionResponse?.id ?? contributionResponse?.data?.id ?? null;

            if (!contributionId) {
                throw new Error(
                    'Impossible de créer la contribution avant le paiement.'
                );
            }

            const paymentCreated = await paymentAPI.create({
                contribution: contributionId,
                provider: moyenId,
                payment_method: moyenId,
                customer_phone: String(telephone).trim(),
                customer_email: '',
                description: `Contribution ${projet.titre}`,
            });

            const paymentId =
                paymentCreated?.id ?? paymentCreated?.payment?.id ?? null;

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
                resultat?.reference ?? resultat?.payment?.reference ?? paymentId;

            if (!reference) {
                throw new Error('Le service de paiement n’a pas retourné de référence.');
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
                ...(typeof erreursChamps === 'object' ? erreursChamps : {}),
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
            <div className="st-page flex min-h-screen items-center justify-center px-4">
                <p
                    className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]"
                    role="status"
                >
                    <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-[var(--st-forest)] border-t-transparent"
                    />
                    Chargement du projet…
                </p>
            </div>
        );
    }

    if (!projet) {
        return (
            <div className="st-page min-h-screen pb-16 sm:pb-20">
                <div className="st-shell max-w-xl pt-16 sm:pt-24">
                    <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                        <span
                            aria-hidden="true"
                            className="size-1.5 rotate-45 bg-[var(--st-terra)]"
                        />
                        Projet introuvable
                    </p>

                    <h1 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.4rem)] font-semibold leading-[0.97] tracking-[-0.035em] text-[var(--st-ink)]">
                        Impossible de charger ce{' '}
                        <span className="italic text-[var(--st-terra)]">projet</span>.
                    </h1>

                    <p className="mt-5 text-[14.5px] leading-relaxed text-[var(--st-muted)]">
                        {projetQuery.isError
                            ? getApiError(projetQuery.error)
                            : 'Le projet demandé n’existe pas ou n’est pas encore publié.'}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Button to="/projects">Retour aux projets</Button>
                        <Button to="/" variante="contour">
                            Retour à l’accueil
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    // Écran de suivi de transaction.
    if (tx) {
        const confirme = paiementConfirme(tx.statut);
        const echoue = paiementEchoue(tx.statut);

        return (
            <div className="st-page flex min-h-screen items-center px-4 py-16">
                <main
                    className="st-shell max-w-xl"
                    role="status"
                    aria-live="polite"
                >
                    {confirme ? (
                        <span className="grid size-14 place-items-center rounded-full bg-[var(--st-forest)] text-[var(--st-sun)]">
                            <HiOutlineCheckCircle size={26} aria-hidden="true" />
                        </span>
                    ) : echoue ? (
                        <span
                            aria-hidden="true"
                            className="grid size-14 place-items-center rounded-full bg-[var(--st-clay)] font-display text-2xl font-bold text-[var(--st-terra-deep)]"
                        >
                            !
                        </span>
                    ) : (
                        <span
                            aria-hidden="true"
                            className="block size-12 animate-spin rounded-full border-4 border-[var(--st-forest)] border-t-transparent"
                        />
                    )}

                    <p className="mt-6 st-kicker text-[var(--st-terra)]">
                        {confirme
                            ? 'Contribution confirmée'
                            : echoue
                              ? 'Paiement non confirmé'
                              : expirationSuivi
                                ? 'Confirmation toujours attendue'
                                : 'En attente de confirmation'}
                    </p>

                    <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.7rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--st-ink)]">
                        {confirme ? (
                            <>
                                Merci pour votre{' '}
                                <span className="italic text-[var(--st-terra)]">
                                    soutien
                                </span>
                                .
                            </>
                        ) : echoue ? (
                            <>
                                Le paiement a{' '}
                                <span className="italic text-[var(--st-terra)]">
                                    échoué
                                </span>
                                .
                            </>
                        ) : (
                            <>
                                Vérification en{' '}
                                <span className="italic text-[var(--st-terra)]">
                                    cours
                                </span>
                                .
                            </>
                        )}
                    </h1>

                    <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-[var(--st-muted)]">
                        {confirme ? (
                            <>
                                Votre contribution de{' '}
                                <strong className="text-[var(--st-ink)]">
                                    {fcfa(Number(montant))}
                                </strong>{' '}
                                au projet « {projet.titre} » a été confirmée par le service
                                de paiement.
                            </>
                        ) : echoue ? (
                            'Le paiement a échoué ou a été annulé. Vérifiez son statut avant de tenter un nouveau paiement.'
                        ) : expirationSuivi ? (
                            'La vérification automatique est terminée, mais le statut final n’a pas été obtenu. Consultez votre historique avant de réessayer.'
                        ) : (
                            <>
                                {moyen?.telephone
                                    ? `Validez la demande sur votre téléphone (${providerLabel(
                                          moyenId
                                      )}).`
                                    : 'Suivez les instructions du prestataire de paiement.'}{' '}
                                Cette page vérifie le statut de la transaction.
                            </>
                        )}
                    </p>

                    {tx.reference && (
                        <p className="mt-5 border-t border-[var(--st-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                            Référence :{' '}
                            <span className="text-[var(--st-ink)]">{tx.reference}</span>
                            {tx.date ? ` · ${dateHeure(tx.date)}` : ''}
                        </p>
                    )}

                    {(erreurs.suivi || erreurs.global) && (
                        <p
                            className="mt-4 rounded-[1rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-4 py-3 text-[12.5px] font-medium leading-relaxed text-[var(--st-terra-deep)]"
                            role="alert"
                        >
                            {erreurs.suivi || erreurs.global}
                        </p>
                    )}

                    <div className="mt-8 flex flex-wrap gap-3">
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
            </div>
        );
    }

    // Formulaire de contribution.
    return (
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <div className="st-shell pt-10 sm:pt-12">
                {/* Fil d'Ariane */}
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[var(--st-line)] pb-4">
                    <nav aria-label="Fil d’Ariane">
                        <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                            <li>
                                <Link
                                    to="/projects"
                                    className="transition-colors hover:text-[var(--st-terra)]"
                                >
                                    Projets
                                </Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <span aria-hidden="true" className="opacity-40">
                                    /
                                </span>
                                <Link
                                    to={`/projects/${identifiantProjet}`}
                                    className="max-w-[16rem] truncate transition-colors hover:text-[var(--st-terra)]"
                                >
                                    {projet.titre}
                                </Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <span aria-hidden="true" className="opacity-40">
                                    /
                                </span>
                                <span aria-current="page">Soutenir</span>
                            </li>
                        </ol>
                    </nav>

                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]">
                        Paiement sécurisé
                    </span>
                </div>

                {/* Chapô */}
                <header className="grid items-end gap-8 pb-10 pt-10 sm:pb-12 sm:pt-12 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                            <span
                                aria-hidden="true"
                                className="size-1.5 rotate-45 bg-[var(--st-terra)]"
                            />
                            Contribution
                        </p>

                        <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--st-ink)]">
                            Soutenir ce{' '}
                            <span className="italic text-[var(--st-terra)]">projet</span>.
                        </h1>

                        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--st-muted)]">
                            Choisissez le montant et le moyen de paiement souhaités. La
                            contribution est confirmée uniquement après vérification du
                            statut communiqué par la passerelle.
                        </p>
                    </div>

                    <div className="lg:col-span-5 lg:justify-self-end">
                        <Link
                            to={`/projects/${identifiantProjet}`}
                            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--st-muted)] transition-colors hover:text-[var(--st-ink)]"
                        >
                            ← Revenir à la présentation du projet
                        </Link>
                    </div>
                </header>

                <BandeauPilote />

                {!collecteReelleActive && (
                    <div
                        className="mt-5 rounded-[1.25rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-5 py-4 text-[12.5px] leading-relaxed text-[var(--st-terra-deep)]"
                        role="status"
                    >
                        <strong className="font-semibold">Collecte réelle désactivée.</strong>{' '}
                        Activez la variable <code>VITE_COLLECTE_REELLE=true</code> pour
                        autoriser les paiements réels via la passerelle officielle.
                    </div>
                )}

                {!projet.campaignId && (
                    <p
                        className="mt-5 rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-card)] px-5 py-4 text-[12.5px] leading-relaxed text-[var(--st-muted)]"
                        role="status"
                    >
                        Aucune campagne active n’est associée à ce projet. Vous pourrez
                        contribuer après sa validation et son activation.
                    </p>
                )}

                <form
                    onSubmit={payer}
                    noValidate
                    className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-12"
                >
                    <div className="space-y-10">
                        {erreurs.global && (
                            <p
                                role="alert"
                                className="rounded-[1rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-4 py-3 text-[12.5px] font-medium leading-relaxed text-[var(--st-terra-deep)]"
                            >
                                {erreurs.global}
                            </p>
                        )}

                        <fieldset>
                            <Legende numero="01">Montant de la contribution</Legende>

                            <div className="mt-5 flex flex-wrap gap-2">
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
                                            className={`h-11 rounded-full border px-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                                                selectionne
                                                    ? 'border-[var(--st-forest)] bg-[var(--st-forest)] text-[var(--st-sun)]'
                                                    : 'border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] hover:border-[var(--st-ink)]'
                                            }`}
                                        >
                                            {fcfa(valeur)}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="mt-5 max-w-xs">
                                <label htmlFor="contribution-montant" className={LABEL}>
                                    Autre montant (FCFA)
                                </label>
                                <input
                                    id="contribution-montant"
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
                                                : Number(event.target.value)
                                        );

                                        setErreurs((precedentes) => ({
                                            ...precedentes,
                                            montant: undefined,
                                        }));
                                    }}
                                    className={`st-field${
                                        erreurs.montant
                                            ? ' border-[var(--st-terra)]'
                                            : ''
                                    }`}
                                />
                                {erreurs.montant && (
                                    <p
                                        role="alert"
                                        className="mt-1.5 text-[11.5px] font-medium text-[var(--st-terra)]"
                                    >
                                        {erreurs.montant}
                                    </p>
                                )}
                            </div>
                        </fieldset>

                        <fieldset>
                            <Legende numero="02">Moyen de paiement</Legende>

                            {erreurs.moyen && (
                                <p
                                    role="alert"
                                    className="mt-3 text-[11.5px] font-medium text-[var(--st-terra)]"
                                >
                                    {erreurs.moyen}
                                </p>
                            )}

                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                {PROVIDERS.map((provider) => (
                                    <label
                                        key={provider.id}
                                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--st-line)] bg-[var(--st-card)] p-3 transition-colors hover:border-[var(--st-ink)] has-[:checked]:border-[var(--st-forest)] has-[:checked]:bg-[var(--st-clay)]"
                                    >
                                        <span className="grid size-14 shrink-0 place-items-center rounded-md border border-[#d3d8d5] bg-white p-1.5">
                                            <img
                                                src={provider.icone}
                                                alt=""
                                                width="44"
                                                height="44"
                                                className="size-11 object-contain"
                                            />
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="block text-base font-semibold leading-tight text-[var(--st-ink)]">
                                                {provider.label}
                                            </span>
                                            <span className="mt-1 block text-sm leading-snug text-[var(--st-muted)]">
                                                {provider.aide}
                                            </span>
                                        </span>

                                        <input
                                            type="radio"
                                            name="moyen"
                                            value={provider.id}
                                            className="mt-0.5 size-4 shrink-0 accent-[var(--st-forest)] dark:accent-[var(--st-sun)]"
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
                                    </label>
                                ))}
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                                <span className="text-sm font-semibold text-[var(--st-muted)]">
                                    Cartes acceptées via PayDunya
                                </span>

                                <PaymentLogos moyens={CARTES} />
                            </div>

                            {moyen?.telephone && (
                                <div className="mt-5 max-w-xs">
                                    <label htmlFor="contribution-tel" className={LABEL}>
                                        Numéro {moyen.label}
                                    </label>
                                    <input
                                        id="contribution-tel"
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
                                        className={`st-field${
                                            erreurs.telephone
                                                ? ' border-[var(--st-terra)]'
                                                : ''
                                        }`}
                                    />
                                    {erreurs.telephone && (
                                        <p
                                            role="alert"
                                            className="mt-1.5 text-[11.5px] font-medium text-[var(--st-terra)]"
                                        >
                                            {erreurs.telephone}
                                        </p>
                                    )}
                                </div>
                            )}

                            {!moyen?.telephone && moyen && (
                                <p className="mt-4 max-w-md text-[12.5px] leading-relaxed text-[var(--st-muted)]">
                                    Le prestataire vous indiquera son parcours de paiement
                                    sécurisé. SEN TALENTA ne doit jamais stocker les données
                                    complètes de votre carte bancaire.
                                </p>
                            )}
                        </fieldset>
                    </div>

                    {/* Récapitulatif */}
                    <aside className="h-fit rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] lg:sticky lg:top-24">
                        <p className="st-kicker text-[var(--st-sun)]">Récapitulatif</p>

                        <p className="mt-4 font-display text-[2.1rem] font-semibold leading-none tracking-[-0.035em] text-[var(--st-sun)]">
                            {fcfa(Number(montant) || 0)}
                        </p>

                        <p className="mt-2.5 text-[12.5px] leading-snug text-[#fbf6e9]/70">
                            Pour « {projet.titre} »
                        </p>

                        <div className="mt-5 border-t border-white/15 pt-4">
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                Moyen choisi
                            </p>

                            <div className="mt-2 flex items-center gap-2.5">
                                {moyen?.icone && (
                                    <span className="grid size-11 shrink-0 place-items-center rounded-md bg-white p-1">
                                        <img
                                            src={moyen.icone}
                                            alt=""
                                            width="36"
                                            height="36"
                                            className="size-9 object-contain"
                                        />
                                    </span>
                                )}

                                <p className="text-[13px] font-semibold">
                                    {moyen?.label || 'Aucun moyen sélectionné'}
                                </p>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variante="soleil"
                            taille="lg"
                            className="mt-6 w-full"
                            chargement={envoi}
                            disabled={envoi || !projet.campaignId}
                        >
                            {collecteReelleActive
                                ? 'Confirmer et payer'
                                : 'Paiements désactivés'}
                        </Button>

                        <p className="mt-4 text-[11px] leading-relaxed text-[#fbf6e9]/50">
                            {collecteReelleActive
                                ? 'La contribution est confirmée uniquement après vérification du statut communiqué par la passerelle de paiement.'
                                : 'La collecte réelle est désactivée. Activez la configuration de paiement pour lancer un prélèvement réel.'}
                        </p>
                    </aside>
                </form>
            </div>
        </div>
    );
}
