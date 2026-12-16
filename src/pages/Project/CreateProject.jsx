
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    FileText,
    ImagePlus,
    LoaderCircle,
    MapPin,
    Save,
    Send,
    Sparkles,
    Wallet,
    X,
} from "lucide-react";

import { useAuthContext } from "@/services/context/AuthContext.jsx";
import { projectAPI } from "@/services/api/services.js";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_TITLE_LENGTH = 200;
const MAX_SHORT_DESCRIPTION_LENGTH = 500;

const PROJECT_TYPES = [
    { value: "music", label: "Musique" },
    { value: "cinema", label: "Cinéma / Audiovisuel" },
    { value: "theater", label: "Théâtre" },
    { value: "dance", label: "Danse" },
    { value: "literature", label: "Littérature" },
    { value: "visual_art", label: "Arts visuels" },
    { value: "fashion", label: "Mode" },
    { value: "craft", label: "Artisanat" },
    { value: "photography", label: "Photographie" },
    { value: "digital_art", label: "Art numérique" },
    { value: "cultural_heritage", label: "Patrimoine culturel" },
    { value: "other", label: "Autre" },
];

const INITIAL_FORM = {
    title: "",
    short_description: "",
    description: "",
    project_type: "",
    domain: "",
    category: "",
    tags: "",
    country: "Sénégal",
    region: "",
    city: "",
    video_url: "",
    objectives: "",
    expected_impact: "",
    beneficiaries: "",
    estimated_budget: "",
    currency: "XOF",
};

const INPUT_CLASS =
    "mt-2 w-full rounded-xl border border-[var(--st-line)] bg-[var(--st-card)] px-4 py-3 " +
    "text-sm text-[var(--st-ink)] outline-none transition " +
    "placeholder:text-[var(--st-muted)] focus:border-[var(--st-forest)] focus:ring-4 " +
    "focus:ring-[var(--st-forest)]/10 disabled:cursor-not-allowed disabled:bg-[var(--st-clay)]";

const LABEL_CLASS =
    "font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--st-muted)]";

const STEPS = [
    { number: 1, label: "Présentation" },
    { number: 2, label: "Objectifs" },
    { number: 3, label: "Localisation" },
];

function Section({ icon: Icon, title, description, children }) {
    return (
        <section className="rounded-[1.75rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:p-7">
            <div className="mb-6 flex items-start gap-3.5">
                <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[var(--st-clay)] text-[var(--st-forest)] dark:text-[var(--st-sun)]">
                    <Icon size={20} />
                </div>

                <div>
                    <h2 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                        {title}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                        {description}
                    </p>
                </div>
            </div>

            {children}
        </section>
    );
}

function Field({label, name, value, onChange, placeholder, required = false, type = "text", maxLength, hint, min, step, disabled = false,}) {
    return (
        <div>
            <label htmlFor={name} className={LABEL_CLASS}>
                {label}
                {required && <span className="ml-1 text-[var(--st-terra)]">*</span>}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                maxLength={maxLength}
                min={min}
                step={step}
                disabled={disabled}
                className={INPUT_CLASS}
            />

            {hint && (
                <p className="mt-1.5 text-xs text-[var(--st-muted)]">{hint}</p>
            )}
        </div>
    );
}

function TextArea({label, name, value, onChange, placeholder, required = false, rows = 4, maxLength, hint,}) {
    return (
        <div>
            <label htmlFor={name} className={LABEL_CLASS}>
                {label}
                {required && <span className="ml-1 text-[var(--st-terra)]">*</span>}
            </label>

            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                rows={rows}
                maxLength={maxLength}
                className={`${INPUT_CLASS} resize-y`}
            />

            {hint && (
                <p className="mt-1.5 text-xs text-[var(--st-muted)]">{hint}</p>
            )}
        </div>
    );
}

function getErrorMessage(error) {
    const data = error?.response?.data;

    if (typeof data === "string" && data.trim()) {
        return data;
    }

    if (data && typeof data === "object") {
        const messages = Object.entries(data)
            .map(([field, value]) => {
                const message = Array.isArray(value)
                    ? value.map(String).join(" ")
                    : typeof value === "string"
                        ? value
                        : value?.detail
                            ? String(value.detail)
                            : "";

                if (!message) return "";

                const label =
                    field === "non_field_errors" || field === "detail"
                        ? ""
                        : `${field} : `;

                return `${label}${message}`;
            })
            .filter(Boolean);

        if (messages.length) {
            return messages.join(" ");
        }
    }

    return (
        error?.message ||
        "Une erreur est survenue. Veuillez réessayer."
    );
}

function normalizeResponse(response) {
    return response?.data?.data ?? response?.data ?? response;
}

export default function CreateProject() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const projectId = searchParams.get("modifier");
    const isEditing = Boolean(projectId);
    const { user, isAuthenticated, isLoading } = useAuthContext();

    const [form, setForm] = useState(INITIAL_FORM);
    const [coverImage, setCoverImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [existingCoverImage, setExistingCoverImage] = useState("");
    const [step, setStep] = useState(1);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingProject, setIsLoadingProject] = useState(isEditing);
    const [error, setError] = useState("");
    const [projectCreated, setProjectCreated] = useState(null);
    const [loadedProject, setLoadedProject] = useState(null);

    // Libère l'URL temporaire de l'aperçu à chaque remplacement
    // de l'image et au démontage du composant.
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    useEffect(() => {
        if (!projectId || isLoading || !isAuthenticated) return undefined;

        let actif = true;

        projectAPI.getMineById(projectId)
            .then((response) => {
                const project = normalizeResponse(response);

                if (!project?.id) {
                    throw new Error(
                        "Le serveur n’a pas retourné les informations du projet."
                    );
                }

                if (
                    !["draft", "pending_review", "rejected"].includes(
                        project.status
                    )
                ) {
                    throw new Error(
                        "Ce projet ne peut plus être modifié depuis cet espace."
                    );
                }

                if (!actif) return;

                setLoadedProject(project);
                setExistingCoverImage(project.cover_image || "");
                setForm({
                    ...INITIAL_FORM,
                    title: project.title || "",
                    short_description: project.short_description || "",
                    description: project.description || "",
                    project_type: project.project_type || "",
                    domain: project.domain || "",
                    category: project.category || "",
                    tags: Array.isArray(project.tags)
                        ? project.tags.join(", ")
                        : "",
                    country: project.country || "",
                    region: project.region || "",
                    city: project.city || "",
                    video_url: project.video_url || "",
                    objectives: Array.isArray(project.objectives)
                        ? project.objectives.join("\n")
                        : "",
                    expected_impact: project.expected_impact || "",
                    beneficiaries: project.beneficiaries || "",
                    estimated_budget:
                        project.estimated_budget == null
                            ? ""
                            : String(project.estimated_budget),
                    currency: project.currency || "XOF",
                });
            })
            .catch((loadError) => {
                if (!actif) return;
                console.error(
                    "[SEN TALENTA] Erreur de chargement du projet :",
                    loadError.response?.status,
                    loadError.response?.data ?? loadError.message
                );
                setError(getErrorMessage(loadError));
            })
            .finally(() => {
                if (actif) setIsLoadingProject(false);
            });

        return () => {
            actif = false;
        };
    }, [projectId, isAuthenticated, isLoading]);

    const updateField = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (error) setError("");
    };

    const updateCover = (event) => {
        const input = event.currentTarget;
        const file = input.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Veuillez sélectionner un fichier image valide.");
            input.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setError("L'image de couverture ne doit pas dépasser 5 Mo.");
            input.value = "";
            return;
        }

        setError("");
        setCoverImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const removeCover = () => {
        setCoverImage(null);
        setImagePreview("");

        const input = document.getElementById("cover_image");
        if (input) input.value = "";

        setError("");
    };

    const validateStep = (stepToValidate = step) => {
        if (stepToValidate === 1) {
            const title = form.title.trim();
            const shortDescription = form.short_description.trim();
            const description = form.description.trim();

            if (
                !title ||
                !shortDescription ||
                !description ||
                !form.project_type
            ) {
                setError(
                    "Veuillez renseigner le titre, les descriptions et le type de projet."
                );
                return false;
            }

            if (title.length > MAX_TITLE_LENGTH) {
                setError(
                    `Le titre ne doit pas dépasser ${MAX_TITLE_LENGTH} caractères.`
                );
                return false;
            }

            if (
                shortDescription.length >
                MAX_SHORT_DESCRIPTION_LENGTH
            ) {
                setError(
                    `La description courte ne doit pas dépasser ${MAX_SHORT_DESCRIPTION_LENGTH} caractères.`
                );
                return false;
            }

            if (form.video_url.trim()) {
                try {
                    const url = new URL(form.video_url.trim());

                    if (!["http:", "https:"].includes(url.protocol)) {
                        throw new Error("URL invalide");
                    }
                } catch {
                    setError(
                        "Veuillez saisir une URL vidéo valide commençant par https:// ou http://."
                    );
                    return false;
                }
            }
        }

        if (stepToValidate === 2) {
            const rawBudget = form.estimated_budget.trim();

            if (rawBudget) {
                const budget = Number(rawBudget);

                if (!Number.isFinite(budget) || budget <= 0) {
                    setError(
                        "Le budget doit être un montant supérieur à zéro."
                    );
                    return false;
                }
            }
        }

        if (stepToValidate === 3 && !form.country.trim()) {
            setError("Veuillez renseigner le pays du projet.");
            return false;
        }

        setError("");
        return true;
    };

    const validateAllSteps = () => {
        for (const stepNumber of [1, 2, 3]) {
            if (!validateStep(stepNumber)) {
                setStep(stepNumber);
                return false;
            }
        }

        return true;
    };

    const handleNext = () => {
        if (!validateStep(step)) return;

        setStep((previous) => Math.min(previous + 1, STEPS.length));
        setError("");
    };

    const handlePrevious = () => {
        setStep((previous) => Math.max(previous - 1, 1));
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading || isSaving) return;

        setError("");

        if (!isAuthenticated) {
            navigate("/login", {
                state: { from: "/projets/deposer" },
            });
            return;
        }

        if (!validateAllSteps()) return;

        setIsSaving(true);

        try {
            const payload = {
                title: form.title.trim(),
                short_description: form.short_description.trim(),
                description: form.description.trim(),
                project_type: form.project_type,
                domain: form.domain.trim(),
                category: form.category.trim(),
                tags: form.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                country: form.country.trim(),
                region: form.region.trim(),
                city: form.city.trim(),
                video_url: form.video_url.trim(),
                objectives: form.objectives
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean),
                expected_impact: form.expected_impact.trim(),
                beneficiaries: form.beneficiaries.trim(),
                estimated_budget: form.estimated_budget.trim()
                    ? Number(form.estimated_budget)
                    : null,
                currency: form.currency,
            };

            const body = new FormData();
            if (isEditing) {
                Object.entries(payload).forEach(([field, value]) => {
                    body.append(
                        field,
                        value == null
                            ? ""
                            : Array.isArray(value)
                                ? JSON.stringify(value)
                                : String(value)
                    );
                });
            } else {
                body.append("data", JSON.stringify(payload));
            }

            if (coverImage) {
                body.append("cover_image", coverImage);
            }

            const response = isEditing
                ? await projectAPI.update(projectId, body)
                : await projectAPI.create(body);
            const savedProject = normalizeResponse(response);

            if (!isEditing && !savedProject?.id) {
                throw new Error(
                    "Le serveur n’a pas confirmé la création du projet."
                );
            }

            setProjectCreated(
                isEditing
                    ? {
                        ...loadedProject,
                        ...payload,
                        ...savedProject,
                        id: projectId,
                        cover_image:
                            savedProject?.cover_image ||
                            existingCoverImage,
                    }
                    : savedProject
            );
        } catch (submitError) {
            console.error(
                "[SEN TALENTA] Erreur de création du projet :",
                submitError.response?.status,
                submitError.response?.data ?? submitError.message
            );
            setError(getErrorMessage(submitError));
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <LoaderCircle
                    className="animate-spin text-[var(--st-forest)]"
                    size={32}
                />
                <span className="ml-3 text-sm text-[var(--st-muted)]">
                    Vérification de votre session...
                </span>
            </div>
        )
    }

    if (!isAuthenticated) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[var(--st-bg)] px-4">
                <div className="w-full max-w-md rounded-3xl border border-[var(--st-line)] bg-[var(--st-card)] p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--st-clay)] text-[var(--st-forest)]">
                        <FileText size={27} />
                    </div>

                    <h1 className="mt-5 text-2xl font-bold text-[var(--st-ink)]">
                        Déposer un projet
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[var(--st-muted)]">
                        Connectez-vous pour présenter votre projet artistique
                        ou culturel sur SEN TALENTA.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/login", {
                                state: { from: "/projets/deposer" },
                            })
                        }
                        className="mt-6 w-full rounded-xl bg-[var(--st-terra)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--st-terra-deep)]"
                    >
                        Se connecter
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/register", {
                                state: { from: "/projets/deposer" },
                            })
                        }
                        className="mt-3 w-full rounded-xl border border-[var(--st-line)] px-5 py-3 font-semibold text-[var(--st-ink)] hover:bg-[var(--st-bg)]"
                    >
                        Créer un compte
                    </button>
                </div>
            </main>
        );
    }

    if (isEditing && isLoadingProject) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <LoaderCircle
                    className="animate-spin text-[var(--st-forest)]"
                    size={32}
                />
                <span className="ml-3 text-sm text-[var(--st-muted)]">
                    Chargement du projet...
                </span>
            </div>
        );
    }

    if (isEditing && !loadedProject) {
        return (
            <main className="mx-auto max-w-xl px-4 py-16">
                <div className="rounded-2xl border border-[var(--st-terra)]/30 bg-[var(--st-sun-soft)] p-6">
                    <h1 className="text-xl font-bold text-[var(--st-terra-deep)]">
                        Modification impossible
                    </h1>
                    <p className="mt-2 whitespace-pre-line text-sm text-[var(--st-terra-deep)]">
                        {error || "Le projet demandé n’a pas pu être chargé."}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        className="mt-5 rounded-xl bg-[var(--st-terra)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--st-terra-deep)]"
                    >
                        Retour à mon espace
                    </button>
                </div>
            </main>
        );
    }

    if (projectCreated) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[var(--st-bg)] px-4">
                <section
                    className="w-full max-w-xl rounded-3xl border border-[var(--st-line)] bg-[var(--st-card)] p-8 text-center shadow-sm"
                    role="status"
                    aria-live="polite"
                >
                    <CheckCircle2
                        className="mx-auto text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                        size={48}
                    />
                    <h1 className="mt-5 text-2xl font-bold text-[var(--st-ink)]">
                        {isEditing
                            ? "Modifications enregistrées"
                            : "Projet transmis pour validation"}
                    </h1>
                    <p className="mt-3 text-[var(--st-muted)]">
                        {isEditing
                            ? `Les informations de « ${projectCreated.title} » ont été mises à jour. Le projet reste dans la file de validation.`
                            : `« ${projectCreated.title} » a été enregistré sur le serveur. Après son approbation et la vérification de votre profil, vous pourrez créer une campagne de financement réelle.`}
                    </p>
                    <p className="mt-3 break-all text-xs text-[var(--st-muted)]">
                        Référence du projet : {projectCreated.id}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/dashboard')}
                        className="mt-6 rounded-xl bg-[var(--st-terra)] px-5 py-3 font-semibold text-white hover:bg-[var(--st-terra-deep)]"
                    >
                        Accéder à mon espace
                    </button>
                </section>
            </main>
        );
    }

    return (
        <div className="st-page min-h-dvh pb-20">
            <div className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
                <nav
                    aria-label="Fil d’Ariane"
                    className="flex flex-wrap items-center gap-2 border-b border-[var(--st-line)] pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--st-muted)]"
                >
                    <span>Accueil</span>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <span>Projets</span>
                    <span aria-hidden="true" className="opacity-40">/</span>
                    <span className="text-[var(--st-ink)]">
                        {isEditing ? 'Modifier' : 'Déposer'}
                    </span>
                </nav>

                <header className="border-b border-[var(--st-line)] pb-9 pt-8">
                    <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
                        SEN TALENTA · Porteurs de projets
                    </p>

                    <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.35rem,4.6vw,3.6rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[var(--st-ink)]">
                        {isEditing
                            ? "Modifier votre projet"
                            : "Donnez vie à votre projet"}
                    </h1>

                    <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--st-muted)]">
                        {isEditing
                            ? "Mettez à jour les informations ou l’image de couverture. Le projet restera en attente de validation."
                            : "Présentez votre initiative artistique ou culturelle. Complétez les trois étapes pour transmettre les informations de votre projet à SEN TALENTA."}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            disabled={isSaving}
                            className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--st-muted)] transition-colors hover:text-[var(--st-terra)] disabled:opacity-50"
                        >
                            <ArrowLeft size={16} />
                            Retour
                        </button>

                        {user && (
                            <p className="text-[12px] text-[var(--st-muted)]">
                                Connecté en tant que{" "}
                                <span className="font-semibold text-[var(--st-ink)]">
                                    {user.full_name ||
                                        user.fullName ||
                                        user.email}
                                </span>
                            </p>
                        )}
                    </div>
                </header>

                <ol className="mb-8 mt-7 grid gap-2 sm:grid-cols-3">
                    {STEPS.map((item) => {
                        const fait = step > item.number;
                        const actif = step === item.number;

                        return (
                            <li key={item.number}>
                                <button
                                    type="button"
                                    disabled={isSaving || item.number >= step}
                                    onClick={() => {
                                        setStep(item.number);
                                        setError("");
                                    }}
                                    aria-current={actif ? 'step' : undefined}
                                    className={`flex w-full items-center gap-3 rounded-[1.1rem] border p-3.5 text-left transition-colors ${
                                        actif
                                            ? 'border-[var(--st-forest)] bg-[var(--st-forest)]'
                                            : 'border-[var(--st-line)] bg-[var(--st-card)]'
                                    } disabled:cursor-default`}
                                >
                                    <span
                                        className={`grid size-8 shrink-0 place-items-center rounded-full font-mono text-[11px] font-bold ${
                                            actif
                                                ? 'bg-[var(--st-sun)] text-[#14231c]'
                                                : fait
                                                    ? 'bg-[var(--st-clay)] text-[var(--st-forest)] dark:text-[var(--st-sun)]'
                                                    : 'bg-[var(--st-clay)] text-[var(--st-muted)]'
                                        }`}
                                    >
                                        {fait ? (
                                            <CheckCircle2 size={16} />
                                        ) : (
                                            String(item.number).padStart(2, '0')
                                        )}
                                    </span>

                                    <span
                                        className={`block text-[13px] font-semibold ${
                                            actif
                                                ? 'text-[var(--st-on-forest)]'
                                                : 'text-[var(--st-ink)]'
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>

                {error && (
                    <div
                        role="alert"
                        className="mb-5 rounded-2xl border border-[var(--st-terra)]/30 bg-[var(--st-sun-soft)] p-4 text-[13px] leading-relaxed text-[var(--st-terra-deep)]"
                    >
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                    className="space-y-6"
                >
                    {step === 1 && (
                        <>
                            <Section
                                icon={FileText}
                                title="Présentation du projet"
                                description="Décrivez clairement votre idée et son ambition."
                            >
                                <div className="space-y-5">
                                    <Field
                                        label="Titre du projet"
                                        name="title"
                                        value={form.title}
                                        onChange={updateField}
                                        placeholder="Ex. : Festival des talents émergents"
                                        maxLength={MAX_TITLE_LENGTH}
                                        required
                                    />

                                    <TextArea
                                        label="Description courte"
                                        name="short_description"
                                        value={form.short_description}
                                        onChange={updateField}
                                        placeholder="Présentez l'essentiel du projet en quelques phrases."
                                        maxLength={MAX_SHORT_DESCRIPTION_LENGTH}
                                        rows={3}
                                        required
                                        hint={`${form.short_description.length}/${MAX_SHORT_DESCRIPTION_LENGTH} caractères`}
                                    />

                                    <TextArea
                                        label="Description détaillée"
                                        name="description"
                                        value={form.description}
                                        onChange={updateField}
                                        placeholder="Contexte, vision, activités prévues, calendrier..."
                                        rows={7}
                                        required
                                    />

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="project_type"
                                                className={LABEL_CLASS}
                                            >
                                                Type de projet{" "}
                                                <span className="text-[var(--st-terra)]">
                                                    *
                                                </span>
                                            </label>

                                            <select
                                                id="project_type"
                                                name="project_type"
                                                value={form.project_type}
                                                onChange={updateField}
                                                required
                                                className={INPUT_CLASS}
                                            >
                                                <option value="">
                                                    Choisir un type de projet
                                                </option>

                                                {PROJECT_TYPES.map((type) => (
                                                    <option
                                                        key={type.value}
                                                        value={type.value}
                                                    >
                                                        {type.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <Field
                                            label="Domaine artistique"
                                            name="domain"
                                            value={form.domain}
                                            onChange={updateField}
                                            placeholder="Ex. : Musique traditionnelle"
                                        />
                                    </div>

                                    <Field
                                        label="Catégorie complémentaire"
                                        name="category"
                                        value={form.category}
                                        onChange={updateField}
                                        placeholder="Ex. : Formation, spectacle, production..."
                                    />

                                    <Field
                                        label="Mots-clés"
                                        name="tags"
                                        value={form.tags}
                                        onChange={updateField}
                                        placeholder="musique, jeunesse, culture"
                                        hint="Séparez les mots-clés par des virgules."
                                    />
                                </div>
                            </Section>

                            <Section
                                icon={ImagePlus}
                                title="Image et vidéo"
                                description="Ajoutez des éléments visuels pour présenter votre projet."
                            >
                                <div>
                                    <label
                                        htmlFor="cover_image"
                                        className={LABEL_CLASS}
                                    >
                                        Image de couverture
                                    </label>

                                    {imagePreview || existingCoverImage ? (
                                        <div className="relative mt-3 overflow-hidden rounded-2xl border border-[var(--st-line)]">
                                            <img
                                                src={
                                                    imagePreview ||
                                                    existingCoverImage
                                                }
                                                alt="Aperçu de la couverture du projet"
                                                className="max-h-72 w-full object-cover"
                                            />

                                            {imagePreview && (
                                                <button
                                                    type="button"
                                                    onClick={removeCover}
                                                    disabled={isSaving}
                                                    aria-label="Annuler le remplacement de l'image"
                                                    className="absolute right-3 top-3 rounded-full bg-[var(--st-card)] p-2 text-[var(--st-ink)] shadow hover:text-[var(--st-terra)] disabled:opacity-50"
                                                >
                                                    <X size={18} />
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        <label
                                            htmlFor="cover_image"
                                            className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--st-line)] bg-[var(--st-bg)] px-6 py-10 text-center transition hover:border-[var(--st-terra)] hover:bg-[var(--st-clay)]"
                                        >
                                            <ImagePlus
                                                size={30}
                                                className="text-[var(--st-forest)]"
                                            />

                                            <span className="mt-3 text-sm font-semibold text-[var(--st-ink)]">
                                                Cliquez pour sélectionner une image
                                            </span>

                                            <span className="mt-1 text-xs text-[var(--st-muted)]">
                                                Image uniquement · 5 Mo maximum
                                            </span>
                                        </label>
                                    )}

                                    <input
                                        id="cover_image"
                                        name="cover_image"
                                        type="file"
                                        accept="image/*"
                                        onChange={updateCover}
                                        disabled={isSaving}
                                        className={
                                            imagePreview || existingCoverImage
                                                ? "mt-3 block text-sm"
                                                : "sr-only"
                                        }
                                    />
                                    {isEditing && existingCoverImage && (
                                        <p className="mt-2 text-xs text-[var(--st-muted)]">
                                            Sélectionnez une nouvelle image pour remplacer la couverture actuelle.
                                        </p>
                                    )}
                                </div>

                                <div className="mt-5">
                                    <Field
                                        label="Lien vidéo de présentation"
                                        name="video_url"
                                        value={form.video_url}
                                        onChange={updateField}
                                        placeholder="https://..."
                                        type="url"
                                    />
                                </div>
                            </Section>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <Section
                                icon={Sparkles}
                                title="Objectifs et impact"
                                description="Expliquez ce que vous voulez accomplir et pour qui."
                            >
                                <div className="space-y-5">
                                    <TextArea
                                        label="Objectifs du projet"
                                        name="objectives"
                                        value={form.objectives}
                                        onChange={updateField}
                                        placeholder={
                                            "Produire un spectacle\nFormer de jeunes artistes\nOrganiser un événement"
                                        }
                                        rows={5}
                                        hint="Un objectif par ligne."
                                    />

                                    <TextArea
                                        label="Impact attendu"
                                        name="expected_impact"
                                        value={form.expected_impact}
                                        onChange={updateField}
                                        placeholder="Quelles retombées artistiques, sociales ou économiques attendez-vous ?"
                                        rows={4}
                                    />

                                    <TextArea
                                        label="Bénéficiaires"
                                        name="beneficiaries"
                                        value={form.beneficiaries}
                                        onChange={updateField}
                                        placeholder="À qui s'adresse votre projet ?"
                                        rows={3}
                                    />
                                </div>
                            </Section>

                            <Section
                                icon={Wallet}
                                title="Budget estimatif"
                                description="Indiquez le budget global envisagé pour réaliser le projet."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        label="Budget estimatif"
                                        name="estimated_budget"
                                        value={form.estimated_budget}
                                        onChange={updateField}
                                        placeholder="Ex. : 2500000"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        hint="Si vous renseignez un montant, il doit être supérieur à zéro."
                                    />

                                    <div>
                                        <label
                                            htmlFor="currency"
                                            className={LABEL_CLASS}
                                        >
                                            Devise
                                        </label>

                                        <select
                                            id="currency"
                                            name="currency"
                                            value={form.currency}
                                            onChange={updateField}
                                            className={INPUT_CLASS}
                                        >
                                            <option value="XOF">
                                                XOF — Franc CFA
                                            </option>
                                            <option value="EUR">
                                                EUR — Euro
                                            </option>
                                            <option value="USD">
                                                USD — Dollar américain
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </Section>
                        </>
                    )}

                    {step === 3 && (
                        <Section
                            icon={MapPin}
                            title="Localisation du projet"
                            description="Précisez où votre projet sera réalisé."
                        >
                            <div className="space-y-5">
                                <Field
                                    label="Pays"
                                    name="country"
                                    value={form.country}
                                    onChange={updateField}
                                    required
                                />

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        label="Région"
                                        name="region"
                                        value={form.region}
                                        onChange={updateField}
                                        placeholder="Ex. : Thiès"
                                    />

                                    <Field
                                        label="Ville"
                                        name="city"
                                        value={form.city}
                                        onChange={updateField}
                                        placeholder="Ex. : Thiès"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl border border-[var(--st-line)] bg-[var(--st-clay)] p-4">
                                <h3 className="text-sm font-bold text-[var(--st-forest)]">
                                    Avant l'enregistrement
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[var(--st-muted)]">
                                    {isEditing
                                        ? "Les modifications sont enregistrées sur le dossier existant. Son statut de validation ne change pas."
                                        : "Votre projet sera créé selon les règles définies par SEN TALENTA. Le backend détermine son statut initial et sa visibilité. La création ne lance pas automatiquement une campagne de financement."}
                                </p>
                            </div>

                            <div className="mt-5 rounded-xl border border-[var(--st-line)] p-4">
                                <p className="text-xs leading-5 text-[var(--st-muted)]">
                                    {isEditing
                                        ? "Porteur du projet : "
                                        : "Compte connecté : "}
                                    <strong>
                                        {user?.email || "Compte connecté"}
                                    </strong>
                                </p>

                                <p className="mt-1 text-xs leading-5 text-[var(--st-muted)]">
                                    {isEditing
                                        ? "Le projet ne peut être modifié que par son porteur."
                                        : "Le backend associe le projet au compte authentifié et vérifie les permissions nécessaires."}
                                </p>
                            </div>
                        </Section>
                    )}

                    <div className="flex flex-col-reverse justify-between gap-3 border-t border-[var(--st-line)] pt-6 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => {
                                if (step === 1) {
                                    navigate(-1);
                                } else {
                                    handlePrevious();
                                }
                            }}
                            disabled={isSaving}
                            className="st-btn st-btn--cream"
                        >
                            <ArrowLeft size={17} />
                            {step === 1
                                ? "Annuler"
                                : "Étape précédente"}
                        </button>

                        {step < STEPS.length ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                disabled={isSaving}
                                className="st-btn st-btn--terra"
                            >
                                Continuer
                                <ArrowRight size={17} />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="st-btn st-btn--terra"
                            >
                                {isSaving ? (
                                    <>
                                        <LoaderCircle
                                            className="animate-spin"
                                            size={18}
                                        />
                                        Enregistrement...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        {isEditing
                                            ? "Enregistrer les modifications"
                                            : "Enregistrer le projet"}
                                        <Send size={16} />
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
