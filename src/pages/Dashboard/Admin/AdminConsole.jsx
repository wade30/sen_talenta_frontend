import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { useAuth } from "@/services/hooks/useAuth.js";
import { getApiError } from "@/services/api/api.js";
import {
    adminAPI,
    campaignAPI,
    donationAPI,
    projectAPI,
    projectHolderAPI,
} from "@/services/api/services.js";

const STATUS_LABELS = {
    draft: "Brouillon",
    pending_review: "En attente",
    unsubmitted: "Non soumis",
    approved: "Approuvé",
    active: "Active",
    paused: "En pause",
    successful: "Objectif atteint",
    completed: "Terminée",
    failed: "Échouée",
    cancelled: "Annulée",
    canceled: "Annulée",
    suspended: "Suspendue",
    rejected: "Refusé",
    archived: "Archivé",
    pending: "En attente",
    processing: "En cours",
    paid: "Payée",
    failed_payment: "Échouée",
    partially_refunded: "Partiellement remboursée",
    refunded: "Remboursée",
};

const STATUS_COLORS = [
    "#2563eb",
    "#14b8a6",
    "#f59e0b",
    "#f97316",
    "#8b5cf6",
    "#64748b",
    "#ef4444",
];

const ROLE_LABELS = {
    user: "Membre",
    backer: "Contributeur",
    project_holder: "Porteur",
    admin: "Administrateur",
    project_moderator: "Modérateur de projets",
};

function getItems(response) {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.results)) return response.results;
    return [];
}

function statusLabel(status) {
    const normalized = String(status || "").toLowerCase();
    return STATUS_LABELS[normalized] || status || "Non renseigné";
}

function formatDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "—"
        : new Intl.DateTimeFormat("fr-FR", {
              dateStyle: "medium",
          }).format(date);
}

function formatAmount(value, currency = "XOF") {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return "—";
    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

function ErrorMessage({ children }) {
    if (!children) return null;
    return (
        <div
            role="alert"
            className="mb-5 whitespace-pre-line rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
            {children}
        </div>
    );
}

function LoadingState({ loading, error, empty, children }) {
    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Chargement des données…
            </div>
        );
    }
    if (error) return <ErrorMessage>{error}</ErrorMessage>;
    if (empty) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                Aucune donnée à afficher pour le moment.
            </div>
        );
    }
    return children;
}

function PageHeading({ eyebrow = "Administration", title, description, action }) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                    {eyebrow}
                </p>
                <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                        {description}
                    </p>
                )}
            </div>
            {action}
        </div>
    );
}

function Panel({ title, description, children, className = "" }) {
    return (
        <section
            className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
        >
            <div className="mb-5">
                <h2 className="font-bold text-slate-900">{title}</h2>
                {description && (
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                )}
            </div>
            {children}
        </section>
    );
}

function StatusBadge({ value }) {
    const normalized = String(value || "").toLowerCase();
    const isPending =
        normalized === "pending_review" ||
        normalized === "pending" ||
        normalized === "unsubmitted";
    const isSuccess = [
        "approved",
        "active",
        "paid",
        "successful",
        "verified",
    ].includes(normalized);
    const isNegative = [
        "rejected",
        "failed",
        "cancelled",
        "canceled",
        "blocked",
        "suspended",
    ].includes(normalized);
    const styles = isPending
        ? "bg-amber-50 text-amber-800 ring-amber-200"
        : isSuccess
          ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
          : isNegative
            ? "bg-red-50 text-red-800 ring-red-200"
            : "bg-slate-100 text-slate-700 ring-slate-200";

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}
        >
            {statusLabel(value)}
        </span>
    );
}

function MetricCard({ label, value, note, accent = "blue" }) {
    const accents = {
        blue: "border-t-blue-600",
        teal: "border-t-teal-500",
        amber: "border-t-amber-500",
        violet: "border-t-violet-500",
    };

    return (
        <div
            className={`rounded-2xl border border-slate-200 border-t-4 bg-white p-5 shadow-sm ${accents[accent]}`}
        >
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                {value}
            </p>
            {note && <p className="mt-2 text-xs text-slate-500">{note}</p>}
        </div>
    );
}

function ChartEmpty() {
    return (
        <div className="grid h-full min-h-48 place-items-center text-sm text-slate-400">
            Pas encore de données
        </div>
    );
}

function useDashboardSummary() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        adminAPI
            .getDashboard()
            .then((response) => {
                if (active) setData(response);
            })
            .catch((requestError) => {
                if (active) setError(getApiError(requestError));
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    return { data, loading, error };
}

function countStatus(rows, status) {
    return rows?.find((row) => row.status === status)?.total ?? 0;
}

function AnalyticsCharts({ data }) {
    const projects = (data?.projects_by_status || []).map((item) => ({
        ...item,
        label: statusLabel(item.status),
    }));
    const projectDomains = (data?.projects_by_domain || []).map((item) => ({
        ...item,
        label: item.domain || "Non renseigné",
    }));
    const campaigns = (data?.campaigns_by_status || []).map((item) => ({
        ...item,
        label: statusLabel(item.status),
    }));
    const monthly = (data?.monthly_contributions_xof || []).map((item) => ({
        ...item,
        label: new Intl.DateTimeFormat("fr-FR", {
            month: "short",
        }).format(new Date(`${item.month}-01T00:00:00`)),
        total: Number(item.total),
    }));

    return (
        <div className="grid gap-5 xl:grid-cols-2">
            <Panel
                title="Projets par statut"
                description="Tous les projets enregistrés, selon leur statut de modération."
            >
                <div className="h-72">
                    {projects.length ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={projects} margin={{ left: 0, right: 12 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis
                                    dataKey="label"
                                    tick={{ fontSize: 11 }}
                                    interval={0}
                                />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar
                                    dataKey="total"
                                    name="Projets"
                                    fill="#2563eb"
                                    radius={[6, 6, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <ChartEmpty />
                    )}
                </div>
            </Panel>

            <Panel
                title="Campagnes par statut"
                description="Répartition des campagnes, brouillons compris."
            >
                <div className="h-72">
                    {campaigns.length ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={campaigns}
                                    dataKey="total"
                                    nameKey="label"
                                    innerRadius={55}
                                    outerRadius={95}
                                    paddingAngle={3}
                                >
                                    {campaigns.map((entry, index) => (
                                        <Cell
                                            key={entry.status}
                                            fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <ChartEmpty />
                    )}
                </div>
                <div className="flex flex-wrap gap-2">
                    {campaigns.map((item, index) => (
                        <span
                            key={item.status}
                            className="inline-flex items-center gap-1.5 text-xs text-slate-600"
                        >
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{
                                    backgroundColor:
                                        STATUS_COLORS[index % STATUS_COLORS.length],
                                }}
                            />
                            {item.label}: {item.total}
                        </span>
                    ))}
                </div>
            </Panel>

            <Panel
                title="Projets par domaine"
                description="Les domaines les plus représentés dans les dossiers enregistrés."
            >
                <div className="h-72">
                    {projectDomains.length ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={projectDomains}
                                layout="vertical"
                                margin={{ left: 12, right: 12 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" allowDecimals={false} />
                                <YAxis
                                    type="category"
                                    dataKey="label"
                                    width={110}
                                    tick={{ fontSize: 11 }}
                                />
                                <Tooltip />
                                <Bar
                                    dataKey="total"
                                    name="Projets"
                                    fill="#7c3aed"
                                    radius={[0, 6, 6, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <ChartEmpty />
                    )}
                </div>
            </Panel>

            <Panel
                title="Contributions encaissées"
                description="Évolution mensuelle des contributions payées en XOF."
                className="xl:col-span-2"
            >
                <div className="h-72">
                    {monthly.length ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={monthly} margin={{ left: 8, right: 16 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="label" />
                                <YAxis />
                                <Tooltip
                                    formatter={(value) => [
                                        formatAmount(value),
                                        "Montant",
                                    ]}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="total"
                                    name="XOF"
                                    stroke="#0f766e"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <ChartEmpty />
                    )}
                </div>
            </Panel>
        </div>
    );
}

function AdminOverview() {
    const { data, loading, error } = useDashboardSummary();
    const currencyTotals = data?.paid_by_currency || [];
    const xofTotal = currencyTotals.find((item) => item.currency === "XOF");

    return (
        <>
            <PageHeading
                title="Vue d’ensemble"
                description="Suivez l’activité de la plateforme et les éléments qui nécessitent une action."
            />
            <LoadingState loading={loading} error={error}>
                <div className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <MetricCard
                            label="Comptes actifs"
                            value={data?.users?.active ?? 0}
                            note={`${data?.users?.blocked ?? 0} compte(s) bloqué(s)`}
                        />
                        <MetricCard
                            label="Projets en attente"
                            value={countStatus(data?.projects_by_status, "pending_review")}
                            note="À examiner et modérer"
                            accent="amber"
                        />
                        <MetricCard
                            label="Campagnes actives"
                            value={countStatus(data?.campaigns_by_status, "active")}
                            note={`${data?.holders?.pending ?? 0} porteur(s) en attente de vérification`}
                            accent="teal"
                        />
                        <MetricCard
                            label="Contributions encaissées"
                            value={formatAmount(xofTotal?.total ?? 0)}
                            note={`${xofTotal?.count ?? 0} contribution(s) payée(s), XOF`}
                            accent="violet"
                        />
                    </div>

                    <AnalyticsCharts data={data} />

                    <Panel
                        title="Repères pour orienter les porteurs"
                        description="Ces indicateurs signalent des dossiers à examiner; ils ne remplacent pas l’évaluation humaine."
                    >
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                ["Dossiers à vérifier", data?.holders?.pending ?? 0],
                                ["Porteurs vérifiés", data?.holders?.verified ?? 0],
                                ["Dossiers rejetés", data?.holders?.rejected ?? 0],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="rounded-xl bg-slate-50 p-4"
                                >
                                    <p className="text-sm text-slate-500">{label}</p>
                                    <p className="mt-1 text-2xl font-bold text-slate-900">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Panel>
                </div>
            </LoadingState>
        </>
    );
}

function Pagination({ page, count, pageSize = 25, onChange }) {
    const pageCount = Math.max(1, Math.ceil((count || 0) / pageSize));
    if (pageCount <= 1) return null;

    return (
        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
                Page {page} sur {pageCount} · {count} résultat(s)
            </span>
            <div className="flex gap-2">
                <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => onChange(page - 1)}
                    className="rounded-lg border border-slate-200 px-3 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Précédent
                </button>
                <button
                    type="button"
                    disabled={page >= pageCount}
                    onClick={() => onChange(page + 1)}
                    className="rounded-lg border border-slate-200 px-3 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Suivant
                </button>
            </div>
        </div>
    );
}

function AdminProjects() {
    const [statusFilter, setStatusFilter] = useState("");
    const [page, setPage] = useState(1);
    const [result, setResult] = useState({ items: [], count: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actingId, setActingId] = useState("");
    const [rejectingId, setRejectingId] = useState("");
    const [rejectionReason, setRejectionReason] = useState("");
    const [moderationComment, setModerationComment] = useState("");

    const loadProjects = useCallback(() => {
        projectAPI
            .adminList({
                page,
                page_size: 25,
                ...(statusFilter ? { status: statusFilter } : {}),
            })
            .then((response) => {
                setResult({
                    items: getItems(response),
                    count: response?.count ?? getItems(response).length,
                });
            })
            .catch((requestError) => setError(getApiError(requestError)))
            .finally(() => setLoading(false));
    }, [page, statusFilter]);

    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    const moderate = async (project, nextStatus) => {
        setActingId(project.id);
        setError("");
        try {
            await projectAPI.adminModerate(project.id, {
                status: nextStatus,
                moderation_comment: moderationComment.trim(),
                ...(nextStatus === "rejected"
                    ? { rejection_reason: rejectionReason.trim() }
                    : {}),
            });
            setRejectingId("");
            setRejectionReason("");
            setModerationComment("");
            setLoading(true);
            loadProjects();
        } catch (requestError) {
            setError(getApiError(requestError));
        } finally {
            setActingId("");
        }
    };

    return (
        <>
            <PageHeading
                title="Modération des projets"
                description="Consultez les projets à chaque étape et approuvez uniquement les dossiers soumis dont le porteur est vérifié."
            />
            <div className="mb-5 flex flex-wrap items-center gap-3">
                <label htmlFor="project-status" className="text-sm font-semibold text-slate-700">
                    Filtrer par statut
                </label>
                <select
                    id="project-status"
                    value={statusFilter}
                    onChange={(event) => {
                        setLoading(true);
                        setError("");
                        setPage(1);
                        setStatusFilter(event.target.value);
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                    <option value="">Tous les projets</option>
                    <option value="pending_review">En attente</option>
                    <option value="approved">Approuvés / en cours</option>
                    <option value="rejected">Refusés</option>
                    <option value="archived">Terminés / archivés</option>
                    <option value="suspended">Suspendus</option>
                    <option value="draft">Brouillons</option>
                </select>
                <span className="text-sm text-slate-500">
                    {result.count} projet(s)
                </span>
            </div>
            <ErrorMessage>{error}</ErrorMessage>
            <LoadingState
                loading={loading}
                error={error}
                empty={result.items.length === 0}
            >
                <div className="space-y-4">
                    {result.items.map((project) => (
                        <article
                            key={project.id}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-lg font-bold text-slate-900">
                                            {project.title}
                                        </h2>
                                        <StatusBadge value={project.status} />
                                    </div>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        {project.short_description || project.description}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                                        <span>
                                            Porteur : {project.project_holder_name || "Non renseigné"}
                                        </span>
                                        <span>
                                            Secteur : {project.domain || project.category || "Non renseigné"}
                                        </span>
                                        <span>Créé le {formatDate(project.created_at)}</span>
                                        {project.project_holder_verified === false && (
                                            <span className="font-semibold text-amber-700">
                                                Porteur non vérifié
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {project.status === "pending_review" && (
                                    <div className="flex shrink-0 flex-wrap gap-2">
                                        <button
                                            type="button"
                                            disabled={
                                                actingId === project.id ||
                                                project.project_holder_verified === false
                                            }
                                            onClick={() => moderate(project, "approved")}
                                            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            title={
                                                project.project_holder_verified === false
                                                    ? "Le porteur doit d’abord être vérifié."
                                                    : undefined
                                            }
                                        >
                                            {actingId === project.id ? "Traitement…" : "Approuver"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setRejectingId(project.id);
                                                setRejectionReason("");
                                                setModerationComment("");
                                            }}
                                            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50"
                                        >
                                            Refuser
                                        </button>
                                    </div>
                                )}
                            </div>

                            {rejectingId === project.id && (
                                <form
                                    className="mt-5 grid gap-3 border-t border-slate-100 pt-4"
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        moderate(project, "rejected");
                                    }}
                                >
                                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                                        Motif du refus
                                        <textarea
                                            required
                                            value={rejectionReason}
                                            onChange={(event) =>
                                                setRejectionReason(event.target.value)
                                            }
                                            rows={2}
                                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                                        />
                                    </label>
                                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                                        Commentaire pour le porteur (facultatif)
                                        <textarea
                                            value={moderationComment}
                                            onChange={(event) =>
                                                setModerationComment(event.target.value)
                                            }
                                            rows={2}
                                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                                        />
                                    </label>
                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            disabled={actingId === project.id}
                                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                                        >
                                            Confirmer le refus
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setRejectingId("")}
                                            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold"
                                        >
                                            Annuler
                                        </button>
                                    </div>
                                </form>
                            )}
                        </article>
                    ))}
                </div>
                <Pagination
                    page={page}
                    count={result.count}
                    onChange={(nextPage) => {
                        setLoading(true);
                        setError("");
                        setPage(nextPage);
                    }}
                />
            </LoadingState>
        </>
    );
}

function AdminCampaigns() {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        campaignAPI
            .list()
            .then((response) => setCampaigns(getItems(response)))
            .catch((requestError) => setError(getApiError(requestError)))
            .finally(() => setLoading(false));
    }, []);

    const filteredCampaigns = useMemo(() => {
        const search = query.trim().toLowerCase();
        return campaigns.filter((campaign) =>
            !search ||
            [
                campaign.title,
                campaign.project?.title,
                campaign.project_title,
                campaign.status,
            ]
                .filter(Boolean)
                .some((value) => String(value).toLowerCase().includes(search)),
        );
    }, [campaigns, query]);

    return (
        <>
            <PageHeading
                title="Campagnes"
                description="Suivez l’état des levées de fonds, les objectifs et les montants collectés."
            />
            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Rechercher une campagne ou un projet…"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:max-w-md"
                />
                <span className="self-center text-sm text-slate-500">
                    {filteredCampaigns.length} campagne(s)
                </span>
            </div>
            <LoadingState
                loading={loading}
                error={error}
                empty={filteredCampaigns.length === 0}
            >
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                            <tr>
                                <th className="px-5 py-3">Campagne / projet</th>
                                <th className="px-5 py-3">Statut</th>
                                <th className="px-5 py-3">Collecté</th>
                                <th className="px-5 py-3">Objectif</th>
                                <th className="px-5 py-3">Contributeurs</th>
                                <th className="px-5 py-3">Fin</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredCampaigns.map((campaign) => (
                                <tr key={campaign.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-slate-900">
                                            {campaign.title || "Campagne sans titre"}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {campaign.project?.title ||
                                                campaign.project_title ||
                                                `Projet ${campaign.project_id || "associé"}`}
                                        </p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <StatusBadge value={campaign.status} />
                                    </td>
                                    <td className="px-5 py-4 font-semibold">
                                        {formatAmount(campaign.amount_raised, campaign.currency)}
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {formatAmount(campaign.goal_amount, campaign.currency)}
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {campaign.contributors_count ?? 0}
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {formatDate(campaign.end_date)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </LoadingState>
        </>
    );
}

function AdminContributions() {
    const [contributions, setContributions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    useEffect(() => {
        donationAPI
            .adminList(statusFilter ? { status: statusFilter } : {})
            .then((response) => setContributions(getItems(response)))
            .catch((requestError) => setError(getApiError(requestError)))
            .finally(() => setLoading(false));
    }, [statusFilter]);

    return (
        <>
            <PageHeading
                title="Contributions"
                description="Consultez les contributions et leur état de paiement. Les informations visibles sont réservées aux administrateurs."
            />
            <div className="mb-5 flex items-center gap-3">
                <label htmlFor="contribution-status" className="text-sm font-semibold text-slate-700">
                    Statut
                </label>
                <select
                    id="contribution-status"
                    value={statusFilter}
                    onChange={(event) => {
                        setLoading(true);
                        setError("");
                        setStatusFilter(event.target.value);
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                    <option value="">Tous</option>
                    <option value="paid">Payées</option>
                    <option value="pending">En attente</option>
                    <option value="processing">En cours</option>
                    <option value="failed">Échouées</option>
                    <option value="refunded">Remboursées</option>
                </select>
                <span className="text-sm text-slate-500">
                    {contributions.length} contribution(s)
                </span>
            </div>
            <LoadingState
                loading={loading}
                error={error}
                empty={contributions.length === 0}
            >
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                            <tr>
                                <th className="px-5 py-3">Référence</th>
                                <th className="px-5 py-3">Contributeur</th>
                                <th className="px-5 py-3">Campagne</th>
                                <th className="px-5 py-3">Montant</th>
                                <th className="px-5 py-3">Statut</th>
                                <th className="px-5 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {contributions.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-4 font-mono text-xs text-slate-600">
                                        {item.reference || item.id}
                                    </td>
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-slate-900">
                                            {item.is_anonymous
                                                ? "Contribution anonyme"
                                                : item.contributor_display || "Membre"}
                                        </p>
                                        {!item.is_anonymous && (
                                            <p className="mt-1 text-xs text-slate-500">
                                                {item.contributor_email}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {item.campaign_title || "—"}
                                    </td>
                                    <td className="px-5 py-4 font-semibold text-slate-900">
                                        {formatAmount(item.amount, item.currency)}
                                    </td>
                                    <td className="px-5 py-4">
                                        <StatusBadge value={item.status} />
                                    </td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {formatDate(item.created_at)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </LoadingState>
        </>
    );
}

function AdminUsers() {
    const { user: currentUser } = useAuth();
    const [result, setResult] = useState({ items: [], count: 0 });
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [savingId, setSavingId] = useState("");
    const [form, setForm] = useState({
        email: "",
        first_name: "",
        last_name: "",
        phone: "",
        password: "",
        passwordConfirm: "",
        account_type: "admin",
        cgu: false,
    });

    const loadUsers = useCallback(() => {
        adminAPI
            .getUsers({
                page,
                page_size: 25,
                ...(search ? { search } : {}),
            })
            .then((response) => {
                setResult({
                    items: getItems(response),
                    count: response?.count ?? getItems(response).length,
                });
            })
            .catch((requestError) => setError(getApiError(requestError)))
            .finally(() => setLoading(false));
    }, [page, search]);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    const submitAdmin = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (form.password !== form.passwordConfirm) {
            setError("Les deux mots de passe ne correspondent pas.");
            return;
        }

        try {
            await adminAPI.createUser({
                email: form.email.trim(),
                first_name: form.first_name.trim(),
                last_name: form.last_name.trim(),
                phone: form.phone.trim(),
                password: form.password,
                account_type: form.account_type,
                cgu: form.cgu,
            });
            setForm({
                email: "",
                first_name: "",
                last_name: "",
                phone: "",
                password: "",
                passwordConfirm: "",
                account_type: "admin",
                cgu: false,
            });
            setSuccess(
                form.account_type === "project_moderator"
                    ? "Le compte modérateur de projets a été créé."
                    : "Le compte administrateur a été créé.",
            );
            if (page === 1) {
                setLoading(true);
                loadUsers();
            } else {
                setLoading(true);
                setPage(1);
            }
        } catch (requestError) {
            setError(getApiError(requestError));
        }
    };

    const updateUser = async (account, payload) => {
        setSavingId(account.id);
        setError("");
        setSuccess("");
        try {
            await adminAPI.updateUser(account.id, payload);
            setSuccess("Les droits du compte ont été mis à jour.");
            setLoading(true);
            loadUsers();
        } catch (requestError) {
            setError(getApiError(requestError));
        } finally {
            setSavingId("");
        }
    };

    const searchable = currentUser?.id;

    return (
        <>
            <PageHeading
                title="Comptes et rôles"
                description="Attribuez les rôles nécessaires et bloquez ou réactivez un compte. Les super-administrateurs sont protégés contre la modification depuis cette page."
            />
            <ErrorMessage>{error}</ErrorMessage>
            {success && (
                <div
                    role="status"
                    className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                    {success}
                </div>
            )}

            <Panel
                title="Ajouter un compte administratif"
                description="Choisissez entre l’administration complète et la modération limitée aux projets. Transmettez le mot de passe initial par un canal sécurisé."
                className="mb-6"
            >
                <form
                    onSubmit={submitAdmin}
                    className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
                >
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Prénom
                        <input
                            required
                            value={form.first_name}
                            onChange={(event) =>
                                setForm({ ...form, first_name: event.target.value })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Nom
                        <input
                            required
                            value={form.last_name}
                            onChange={(event) =>
                                setForm({ ...form, last_name: event.target.value })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        E-mail
                        <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(event) =>
                                setForm({ ...form, email: event.target.value })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Téléphone
                        <input
                            type="tel"
                            required
                            placeholder="+2217XXXXXXXX"
                            value={form.phone}
                            onChange={(event) =>
                                setForm({ ...form, phone: event.target.value })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Rôle
                        <select
                            value={form.account_type}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    account_type: event.target.value,
                                })
                            }
                            className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-normal"
                        >
                            <option value="admin">Administrateur</option>
                            <option value="project_moderator">
                                Modérateur de projets
                            </option>
                        </select>
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Mot de passe initial
                        <input
                            type="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            value={form.password}
                            onChange={(event) =>
                                setForm({ ...form, password: event.target.value })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold text-slate-700">
                        Confirmer le mot de passe
                        <input
                            type="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            value={form.passwordConfirm}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    passwordConfirm: event.target.value,
                                })
                            }
                            className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                    <label className="flex items-start gap-2 text-sm text-slate-600 md:col-span-2 xl:col-span-3">
                        <input
                            type="checkbox"
                            required
                            checked={form.cgu}
                            onChange={(event) =>
                                setForm({ ...form, cgu: event.target.checked })
                            }
                            className="mt-1"
                        />
                        <span>
                            La personne invitée a accepté les conditions
                            d’utilisation et la politique de confidentialité.
                        </span>
                    </label>
                    <div className="md:col-span-2 xl:col-span-3">
                        <button
                            type="submit"
                            className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
                        >
                            Créer le compte{" "}
                            {form.account_type === "project_moderator"
                                ? "modérateur"
                                : "administrateur"}
                        </button>
                    </div>
                </form>
            </Panel>

            <Panel
                title="Utilisateurs"
                description={`${result.count} compte(s) enregistré(s)`}
            >
                <form
                    className="mb-4 flex flex-col gap-2 sm:flex-row"
                    onSubmit={(event) => {
                        event.preventDefault();
                        setLoading(true);
                        setError("");
                        setPage(1);
                        setSearch(searchInput.trim());
                    }}
                >
                    <input
                        type="search"
                        value={searchInput}
                        onChange={(event) => setSearchInput(event.target.value)}
                        placeholder="Rechercher par nom, e-mail ou téléphone…"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm sm:max-w-md"
                    />
                    <button
                        type="submit"
                        className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Rechercher
                    </button>
                </form>

                <LoadingState
                    loading={loading}
                    error={error}
                    empty={result.items.length === 0}
                >
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                                <tr>
                                    <th className="px-4 py-3">Compte</th>
                                    <th className="px-4 py-3">Rôle</th>
                                    <th className="px-4 py-3">État</th>
                                    <th className="px-4 py-3">Créé le</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {result.items.map((account) => {
                                    const protectedAccount =
                                        account.is_superuser ||
                                        account.id === searchable;
                                    return (
                                        <tr key={account.id}>
                                            <td className="px-4 py-4">
                                                <p className="font-semibold text-slate-900">
                                                    {[account.first_name, account.last_name]
                                                        .filter(Boolean)
                                                        .join(" ") || "Sans nom"}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {account.email}
                                                </p>
                                                {account.is_superuser && (
                                                    <span className="mt-1 inline-block text-xs font-bold text-violet-700">
                                                        Super-administrateur
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-4">
                                                <select
                                                    value={account.account_type}
                                                    disabled={
                                                        protectedAccount ||
                                                        savingId === account.id
                                                    }
                                                    onChange={(event) => {
                                                        const nextRole =
                                                            event.target.value;
                                                        if (
                                                            nextRole === "admin" &&
                                                            account.account_type !== "admin" &&
                                                            !window.confirm(
                                                                `Attribuer les droits administrateur à ${account.email} ?`,
                                                            )
                                                        ) {
                                                            return;
                                                        }
                                                        updateUser(account, {
                                                            account_type: nextRole,
                                                        });
                                                    }}
                                                    className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs disabled:bg-slate-100"
                                                >
                                                    {Object.entries(ROLE_LABELS).map(
                                                        ([value, label]) => (
                                                            <option
                                                                key={value}
                                                                value={value}
                                                            >
                                                                {label}
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                            </td>
                                            <td className="px-4 py-4">
                                                <StatusBadge
                                                    value={
                                                        account.is_active
                                                            ? "active"
                                                            : "blocked"
                                                    }
                                                />
                                            </td>
                                            <td className="px-4 py-4 text-slate-500">
                                                {formatDate(account.created_at)}
                                            </td>
                                            <td className="px-4 py-4">
                                                <button
                                                    type="button"
                                                    disabled={
                                                        protectedAccount ||
                                                        savingId === account.id
                                                    }
                                                    onClick={() =>
                                                        window.confirm(
                                                            account.is_active
                                                                ? `Bloquer le compte ${account.email} ?`
                                                                : `Réactiver le compte ${account.email} ?`,
                                                        ) &&
                                                        updateUser(account, {
                                                            is_active: !account.is_active,
                                                        })
                                                    }
                                                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    {account.is_active
                                                        ? "Bloquer"
                                                        : "Débloquer"}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <Pagination
                        page={page}
                        count={result.count}
                        onChange={(nextPage) => {
                            setLoading(true);
                            setError("");
                            setPage(nextPage);
                        }}
                    />
                </LoadingState>
            </Panel>
        </>
    );
}

function AdminHolders() {
    const [result, setResult] = useState({ items: [], count: 0 });
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        projectHolderAPI
            .adminList({ page, page_size: 25 })
            .then((response) =>
                setResult({
                    items: getItems(response),
                    count: response?.count ?? getItems(response).length,
                }),
            )
            .catch((requestError) => setError(getApiError(requestError)))
            .finally(() => setLoading(false));
    }, [page]);

    const recommendationFor = (holder) => {
        const verificationStatus = String(
            holder.verification_status || "",
        ).toLowerCase();
        if (verificationStatus === "rejected") {
            return "Accompagner la correction des pièces rejetées.";
        }
        if (verificationStatus !== "verified") {
            return "Aider à compléter le dossier de vérification.";
        }
        if (!holder.can_launch_campaign) {
            return "Examiner les conditions d’accès à une campagne.";
        }
        return "Prêt pour un accompagnement au lancement et à la collecte.";
    };

    return (
        <>
            <PageHeading
                title="Porteurs et orientations"
                description="Repérez les besoins d’accompagnement à partir de la vérification et de l’accès aux campagnes. Les recommandations sont des pistes à examiner avec chaque porteur."
            />
            <LoadingState
                loading={loading}
                error={error}
                empty={result.items.length === 0}
            >
                <div className="space-y-3">
                    {result.items.map((holder) => (
                        <article
                            key={holder.id}
                            className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(16rem,1fr)]"
                        >
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="font-bold text-slate-900">
                                        {holder.first_name} {holder.last_name}
                                    </h2>
                                    <StatusBadge value={holder.verification_status} />
                                </div>
                                <p className="mt-1 text-sm text-slate-600">
                                    {holder.company_name || holder.sector || "Porteur de projet"}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                                    <span>{holder.email}</span>
                                    <span>{holder.phone}</span>
                                    <span>
                                        {[holder.city, holder.address]
                                            .filter(Boolean)
                                            .join(" · ") || "Localisation non renseignée"}
                                    </span>
                                </div>
                            </div>
                            <div className="rounded-xl bg-blue-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
                                    Piste d’orientation
                                </p>
                                <p className="mt-2 text-sm leading-6 text-blue-950">
                                    {recommendationFor(holder)}
                                </p>
                                {holder.rejection_reason && (
                                    <p className="mt-2 text-xs text-slate-600">
                                        Motif indiqué : {holder.rejection_reason}
                                    </p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
                <Pagination
                    page={page}
                    count={result.count}
                    onChange={(nextPage) => {
                        setLoading(true);
                        setError("");
                        setPage(nextPage);
                    }}
                />
            </LoadingState>
        </>
    );
}

function AdminAnalytics() {
    const { data, loading, error } = useDashboardSummary();
    const projectRows = data?.projects_by_status || [];
    const contributionRows = data?.contributions_by_status || [];

    return (
        <>
            <PageHeading
                title="Analyses de la plateforme"
                description="Les visualisations sont calculées à partir des données réelles du backend, sans valeurs de démonstration."
            />
            <LoadingState loading={loading} error={error}>
                <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        label="Projets enregistrés"
                        value={projectRows.reduce(
                            (total, item) => total + Number(item.total || 0),
                            0,
                        )}
                    />
                    <MetricCard
                        label="Contributions"
                        value={contributionRows.reduce(
                            (total, item) => total + Number(item.total || 0),
                            0,
                        )}
                        accent="teal"
                    />
                    <MetricCard
                        label="Porteurs vérifiés"
                        value={data?.holders?.verified ?? 0}
                        accent="violet"
                    />
                    <MetricCard
                        label="Comptes bloqués"
                        value={data?.users?.blocked ?? 0}
                        accent="amber"
                    />
                </div>
                <AnalyticsCharts data={data} />
            </LoadingState>
        </>
    );
}

export default function AdminConsole({ section = "overview" }) {
    switch (section) {
        case "users":
            return <AdminUsers />;
        case "projects":
            return <AdminProjects />;
        case "campaigns":
            return <AdminCampaigns />;
        case "contributions":
            return <AdminContributions />;
        case "holders":
            return <AdminHolders />;
        case "analytics":
            return <AdminAnalytics />;
        default:
            return <AdminOverview />;
    }
}
