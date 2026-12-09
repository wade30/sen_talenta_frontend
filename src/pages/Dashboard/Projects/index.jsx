import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import Badge from '../../../components/ui/Badge.jsx';
import Button from '../../../components/ui/Button.jsx';
import EtatVide from '../../../components/ui/EtatVide.jsx';
import Field from '../../../components/ui/Field.jsx';
import { getApiError } from '../../../services/api/api.js';
import {
    campaignAPI,
    projectAPI,
    projectHolderAPI,
} from '../../../services/api/services.js';

const asList = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.results)) return response.results;
    return [];
};

const PROJECT_STATUSES = {
    draft: ['neutre', 'Brouillon'],
    pending_review: ['soleil', 'En validation'],
    approved: ['succes', 'Approuvé'],
    rejected: ['alerte', 'À corriger'],
    suspended: ['alerte', 'Suspendu'],
    archived: ['neutre', 'Archivé'],
};

const CAMPAIGN_STATUSES = {
    draft: 'Brouillon',
    pending_review: 'En validation',
    approved: 'Approuvée — activation en attente',
    active: 'En collecte',
    paused: 'En pause',
    successful: 'Objectif atteint',
    completed: 'Terminée',
    cancelled: 'Annulée',
};

function CampaignForm({ project, onCancel, onCreated }) {
    const [values, setValues] = useState({
        title: project.title || '',
        short_description: project.short_description || '',
        description: '',
        goal_amount: project.estimated_budget || '',
        end_date: '',
    });
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const update = (event) => {
        setValues((previous) => ({
            ...previous,
            [event.target.name]: event.target.value,
        }));
    };

    const submit = async (event) => {
        event.preventDefault();
        setError('');
        setSaving(true);

        try {
            const payload = {
                project: project.id,
                title: values.title.trim(),
                short_description: values.short_description.trim(),
                description: values.description.trim(),
                goal_amount: Number(values.goal_amount),
                currency: project.currency || 'XOF',
                allow_anonymous_contributions: false,
                show_contributor_names: true,
                ...(values.end_date
                    ? {
                        end_date: new Date(
                            `${values.end_date}T23:59:59`,
                        ).toISOString(),
                    }
                    : {}),
            };

            const campaign = await campaignAPI.create(payload);

            try {
                await campaignAPI.submit(campaign.id);
            } catch (submitError) {
                await onCreated(false);
                setError(
                    `La campagne a été créée en brouillon, mais sa soumission a échoué : ${getApiError(submitError)}`,
                );
                return;
            }

            onCreated();
        } catch (createError) {
            setError(getApiError(createError));
        } finally {
            setSaving(false);
        }
    };

    return (
        <form
            onSubmit={submit}
            className="mt-4 space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700"
        >
            <h3 className="font-bold">Créer une campagne pour « {project.title} »</h3>
            <Field
                label="Titre de la campagne"
                name="title"
                value={values.title}
                onChange={update}
                required
            />
            <Field
                label="Résumé"
                name="short_description"
                as="textarea"
                rows={2}
                value={values.short_description}
                onChange={update}
                required
            />
            <Field
                label="Description de la campagne"
                name="description"
                as="textarea"
                rows={4}
                value={values.description}
                onChange={update}
                required
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <Field
                    label="Objectif (FCFA)"
                    name="goal_amount"
                    type="number"
                    min="1"
                    step="1"
                    value={values.goal_amount}
                    onChange={update}
                    required
                />
                <Field
                    label="Date de fin (facultative)"
                    name="end_date"
                    type="date"
                    value={values.end_date}
                    onChange={update}
                />
            </div>
            {error && (
                <p role="alert" className="text-sm text-rose-700">
                    {error}
                </p>
            )}
            <div className="flex flex-wrap gap-3">
                <Button type="submit" chargement={saving} disabled={saving}>
                    Créer et soumettre à validation
                </Button>
                <Button
                    type="button"
                    variante="contour"
                    onClick={onCancel}
                    disabled={saving}
                >
                    Annuler
                </Button>
            </div>
        </form>
    );
}

export default function DashboardProjects() {
    const queryClient = useQueryClient();
    const [campaignProject, setCampaignProject] = useState(null);
    const projectsQuery = useQuery({
        queryKey: ['mes-projets'],
        queryFn: () => projectAPI.getMine({ page_size: 50 }),
    });
    const campaignsQuery = useQuery({
        queryKey: ['mes-campagnes'],
        queryFn: () => campaignAPI.getMine(),
    });
    const holderQuery = useQuery({
        queryKey: ['profil-porteur'],
        queryFn: async () => {
            const response = await projectHolderAPI.getMe();
            return response?.profile ?? response;
        },
    });

    const projects = asList(projectsQuery.data);
    const campaigns = asList(campaignsQuery.data);
    const canLaunchCampaign =
        holderQuery.data?.can_launch_campaign === true;

    const rafraichir = async (closeForm = true) => {
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: ['mes-projets'] }),
            queryClient.invalidateQueries({ queryKey: ['mes-campagnes'] }),
        ]);
        if (closeForm) setCampaignProject(null);
    };

    return (
        <main className="max-w-4xl space-y-6">
            <header className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-extrabold">Mes projets et campagnes</h1>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                        Les projets et collectes affichés ici sont ceux enregistrés sur le serveur.
                    </p>
                </div>
                <Button to="/projets/deposer">Déposer un projet</Button>
            </header>

            {(projectsQuery.isError || campaignsQuery.isError) && (
                <p role="alert" className="rounded-xl border border-rose-300 p-4 text-sm text-rose-800">
                    {getApiError(projectsQuery.error || campaignsQuery.error)}
                </p>
            )}

            {(holderQuery.isError && !projectsQuery.isError) && (
                <p role="status" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                    Le statut de vérification du profil porteur n’a pas pu être chargé.
                    La création de campagne restera indisponible jusqu’à sa confirmation.
                </p>
            )}

            {(projectsQuery.isLoading || campaignsQuery.isLoading) && (
                <p role="status" className="animate-pulse">Chargement des projets…</p>
            )}

            {!projectsQuery.isLoading && !projectsQuery.isError && projects.length === 0 && (
                <EtatVide
                    titre="Aucun projet réel"
                    texte="Déposez un projet : il sera créé sur le serveur et transmis au processus de validation."
                    action="Déposer un projet"
                    to="/projets/deposer"
                />
            )}

            <ul className="space-y-4">
                {projects.map((project) => {
                    const [tone, label] =
                        PROJECT_STATUSES[project.status] || ['neutre', project.status];
                    const campaign = campaigns.find(
                        (item) =>
                            String(item.project_id ?? item.project) ===
                            String(project.id),
                    );
                    return (
                        <li
                            key={project.id}
                            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-bold">{project.title}</h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {[project.city, project.region, project.country]
                                            .filter(Boolean)
                                            .join(' · ')}
                                    </p>
                                </div>
                                <Badge ton={tone}>{label}</Badge>
                            </div>

                            {project.cover_image && (
                                <img
                                    src={project.cover_image}
                                    alt={`Couverture de ${project.title}`}
                                    className="mt-4 max-h-64 w-full rounded-xl object-cover"
                                />
                            )}

                            {campaign ? (
                                <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-800">
                                    <p className="font-semibold">
                                        Campagne : {campaign.title}
                                    </p>
                                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                                        {CAMPAIGN_STATUSES[campaign.status] || campaign.status}
                                    </p>
                                </div>
                            ) : project.status !== 'approved' ? (
                                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                                    La création de campagne sera disponible après l’approbation du projet.
                                </p>
                            ) : !canLaunchCampaign ? (
                                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                                    Le profil porteur doit être vérifié et autorisé à lancer une campagne.
                                </p>
                            ) : (
                                <Button
                                    className="mt-4"
                                    onClick={() => setCampaignProject(project)}
                                >
                                    Créer une campagne
                                </Button>
                            )}

                            {["draft", "pending_review", "rejected"].includes(
                                project.status,
                            ) && (
                                <div className="mt-4">
                                    <Link
                                        to={`/projets/deposer?modifier=${encodeURIComponent(project.id)}`}
                                        className="inline-flex items-center rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                                    >
                                        Modifier le projet
                                    </Link>
                                </div>
                            )}

                            {campaignProject?.id === project.id && (
                                <CampaignForm
                                    project={project}
                                    onCancel={() => setCampaignProject(null)}
                                    onCreated={rafraichir}
                                />
                            )}
                        </li>
                    );
                })}
            </ul>

            {projects.length === 0 && projectsQuery.isError && (
                <Link to="/projets/deposer" className="font-semibold underline">
                    Accéder au dépôt de projet
                </Link>
            )}
        </main>
    );
}
