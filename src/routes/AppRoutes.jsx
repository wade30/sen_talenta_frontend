
import { lazy, Suspense } from "react";
import {
    Routes,
    Route,
    Navigate,
    useParams,
} from "react-router-dom";

import RoleBasedRoute from "./RoleBasedRoute.jsx";
import PublicLayout from "../layouts/PublicLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import DashboardLayout from "../layouts/dashboard/DashboardLayout.jsx";
import AdminLayout from "../layouts/dashboard/AdminLayout.jsx";

import {
    ROLES,
    normalizeRole,
} from "../config/roles.js";

// --------------------------------------------------
// Chargement différé des pages
// --------------------------------------------------

const PageLoader = () => (
    <div
        className="grid min-h-[60vh] w-full place-items-center p-8"
        role="status"
        aria-live="polite"
    >
        <div className="bande-wax w-28 animate-pulse rounded-full" />
        <span className="sr-only">Chargement...</span>
    </div>
);

const page = (loader) => lazy(loader);

// --------------------------------------------------
// Pages publiques
// --------------------------------------------------

const Home = page(() => import("../pages/Home"));
const About = page(() => import("../pages/About"));

const Projects = page(() => import("../pages/Projects"));
const ProjectDetail = page(() => import("../pages/Project"));

const CreateProject = page(
    () => import("../pages/Project/CreateProject")
);

const Contributions = page(
    () => import("../pages/Contributions")
);

const Talents = page(() => import("../pages/Talents"));
const TalentDetail = page(() => import("../pages/Talent"));

const Programs = page(() => import("../pages/Programs"));
const ProgramDetail = page(() => import("../pages/Program"));

const Opportunities = page(
    () => import("../pages/Opportunities")
);

const OpportunityDetail = page(
    () => import("../pages/Opportunity")
);

const Training = page(() => import("../pages/Training"));
const CourseDetail = page(() => import("../pages/Course"));

const Events = page(() => import("../pages/Events"));
const EventDetail = page(() => import("../pages/Event"));

const Community = page(() => import("../pages/Community"));
const Partners = page(() => import("../pages/Partners"));
const News = page(() => import("../pages/News"));

const ArticleDetail = page(() => import("../pages/Article"));
const Contact = page(() => import("../pages/Contact"));
const Search = page(() => import("../pages/Search"));
const FAQ = page(() => import("../pages/FAQ"));
const Legal = page(() => import("../pages/Legal"));
const Ecosystem = page(() => import("../pages/Ecosystem"));
const Pricing = page(() => import("../pages/Pricing"));
const Trust = page(() => import("../pages/Trust"));

// --------------------------------------------------
// Authentification
// --------------------------------------------------

const Login = page(() => import("../pages/Auth/Login"));
const Register = page(() => import("../pages/Auth/Register"));

const ForgotPassword = page(
    () => import("../pages/Auth/ForgotPassword")
);

const ResetPassword = page(
    () => import("../pages/Auth/ResetPassword")
);

const VerifyOTP = page(
    () => import("../pages/Auth/VerifyOTP")
);

const VerifyEmail = page(
    () => import("../pages/Auth/VerifyEmail")
);

// --------------------------------------------------
// Pages du tableau de bord
// --------------------------------------------------

const Overview = page(
    () => import("../pages/Dashboard/Overview")
);

const Profile = page(
    () => import("../pages/Dashboard/Profile")
);

const DashboardProjects = page(
    () => import("../pages/Dashboard/Projects")
);

const Donations = page(
    () => import("../pages/Dashboard/Donations")
);

const Wallet = page(
    () => import("../pages/Dashboard/Wallet/WalletPage.jsx")
);

const Mentoring = page(
    () => import("../pages/Dashboard/Mentoring")
);

const DashboardNotifications = page(
    () => import("../pages/Dashboard/NotificationsPage.jsx")
);

const Settings = page(
    () => import("../pages/Dashboard/SettingsPage.jsx")
);

const Validation = page(
    () => import("../pages/Dashboard/Validation")
);

const AdminConsole = page(
    () => import("../pages/Dashboard/Admin/AdminConsole.jsx")
);

// --------------------------------------------------
// Pages d'erreur
// --------------------------------------------------

const Unauthorized = page(
    () => import("../pages/Errors/Unauthorized")
);

const Forbidden = page(
    () => import("../pages/Errors/Forbidden")
);

const NotFound = page(
    () => import("../pages/Errors/NotFound")
);

const ServerError = page(
    () => import("../pages/Errors/ServerError")
);

// --------------------------------------------------
// Composants associés aux routes des modules
// Les clés correspondent à MODULES_PAR_ROLE.
// --------------------------------------------------

const MODULES = {
    profile: <Profile />,
    "projects/*": <DashboardProjects />,
    "donations/*": <Donations />,
    "wallet/*": <Wallet />,
    "mentoring/*": <Mentoring />,
    "notifications/*": <DashboardNotifications />,
    "settings/*": <Settings />,
    "validation/*": <Validation />,
};

// --------------------------------------------------
// Modules accessibles selon le rôle
// --------------------------------------------------

const MODULES_PAR_ROLE = {
    creative: [
        "profile",
        "projects/*",
        "donations/*",
        "wallet/*",
        "mentoring/*",
        "notifications/*",
        "settings/*",
        "validation/*",
    ],

    donor: [
        "profile",
        "donations/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],

    organization: [
        "profile",
        "projects/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],

    mentor: [
        "profile",
        "mentoring/*",
        "notifications/*",
        "settings/*",
    ],

    investor: [
        "profile",
        "projects/*",
        "donations/*",
        "wallet/*",
        "notifications/*",
        "settings/*",
    ],

    project_moderator: [],
};

// --------------------------------------------------
// Redirection de l'ancienne URL de contribution
// --------------------------------------------------

function AncienneRouteContribution() {
    const { id } = useParams();

    if (!id) {
        return <Navigate to="/projects" replace />;
    }

    return (
        <Navigate
            to={`/projects/${encodeURIComponent(id)}/contribute`}
            replace
        />
    );
}

// --------------------------------------------------
// Redirection vers le tableau de bord selon le rôle
// --------------------------------------------------

function RedirectionEspace({ currentUser, isLoading }) {
    if (isLoading) {
        return <PageLoader />;
    }

    if (!currentUser) {
        return <Navigate to="/auth/login" replace />;
    }

    const role = normalizeRole(currentUser);
    const target = role ? ROLES[role]?.base : null;

    if (!target) {
        return <Navigate to="/403" replace />;
    }

    return <Navigate to={target} replace />;
}

// --------------------------------------------------
// Routes de l'application
// --------------------------------------------------

export default function AppRoutes({
                                      currentUser,
                                      isLoadingSession = false,
                                  }) {
    const userRole = normalizeRole(currentUser);

    console.log("[SEN TALENTA] Utilisateur :", currentUser);
    console.log("[SEN TALENTA] Rôle normalisé :", userRole);
    console.log("[SEN TALENTA] URL attendue :", ROLES[userRole]?.base);
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                {/* ================================
                    Pages publiques
                ================================= */}

                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/projects/:id"
                        element={<ProjectDetail />}
                    />

                    <Route
                        path="/projects/:id/contribute"
                        element={<Contributions />}
                    />

                    <Route
                        path="/projects/:id/contribution"
                        element={<AncienneRouteContribution />}
                    />

                    <Route
                        path="/projets/deposer"
                        element={<CreateProject />}
                    />

                    {/* Compatibilité avec les anciennes URL */}

                    <Route
                        path="/campaigns"
                        element={
                            <Navigate to="/projects" replace />
                        }
                    />

                    <Route
                        path="/campaigns/:id"
                        element={
                            <Navigate to="/projects" replace />
                        }
                    />

                    <Route path="/talents" element={<Talents />} />

                    <Route
                        path="/talents/:id"
                        element={<TalentDetail />}
                    />

                    <Route path="/programs" element={<Programs />} />

                    <Route
                        path="/programs/:id"
                        element={<ProgramDetail />}
                    />

                    <Route
                        path="/opportunities"
                        element={<Opportunities />}
                    />

                    <Route
                        path="/opportunities/:id"
                        element={<OpportunityDetail />}
                    />

                    <Route path="/training" element={<Training />} />

                    <Route
                        path="/training/:id"
                        element={<CourseDetail />}
                    />

                    <Route path="/events" element={<Events />} />

                    <Route
                        path="/events/:id"
                        element={<EventDetail />}
                    />

                    <Route path="/ecosystem" element={<Ecosystem />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/trust" element={<Trust />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/partners" element={<Partners />} />
                    <Route path="/news" element={<News />} />

                    <Route
                        path="/news/:id"
                        element={<ArticleDetail />}
                    />

                    <Route path="/contact" element={<Contact />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/legal/*" element={<Legal />} />
                </Route>

                {/* ================================
                    Compatibilité des anciennes URL
                ================================= */}

                <Route
                    path="/login"
                    element={
                        <Navigate to="/auth/login" replace />
                    }
                />

                <Route
                    path="/register"
                    element={
                        <Navigate to="/auth/register" replace />
                    }
                />

                {/* ================================
                    Authentification
                ================================= */}

                <Route path="/auth" element={<AuthLayout />}>
                    <Route
                        index
                        element={<Navigate to="login" replace />}
                    />

                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />

                    <Route
                        path="forgot-password"
                        element={<ForgotPassword />}
                    />

                    <Route
                        path="reset-password"
                        element={<ResetPassword />}
                    />

                    <Route
                        path="verify-otp"
                        element={<VerifyOTP />}
                    />

                    <Route
                        path="verify-email"
                        element={<VerifyEmail />}
                    />
                </Route>

                {/* ================================
                    Espaces protégés par rôle
                ================================= */}

                <Route
                    element={
                        <RoleBasedRoute
                            userRole={userRole}
                            allowedRoles={["admin"]}
                            isLoading={isLoadingSession}
                        />
                    }
                >
                    <Route
                        path="/dashboard/admin"
                        element={<AdminLayout />}
                    >
                        <Route
                            index
                            element={<AdminConsole section="overview" />}
                        />
                        <Route path="profile" element={<Profile />} />
                        <Route
                            path="users"
                            element={<AdminConsole section="users" />}
                        />
                        <Route
                            path="projects"
                            element={<AdminConsole section="projects" />}
                        />
                        <Route
                            path="campaigns"
                            element={<AdminConsole section="campaigns" />}
                        />
                        <Route
                            path="contributions"
                            element={<AdminConsole section="contributions" />}
                        />
                        <Route
                            path="holders"
                            element={<AdminConsole section="holders" />}
                        />
                        <Route
                            path="analytics"
                            element={<AdminConsole section="analytics" />}
                        />
                    </Route>
                </Route>

                {Object.entries(MODULES_PAR_ROLE).map(
                    ([role, modulePaths]) => {
                        const roleConfig = ROLES[role];

                        if (!roleConfig?.base) {
                            return null;
                        }

                        return (
                            <Route
                                key={`rbac-${role}`}
                                element={
                                    <RoleBasedRoute
                                        userRole={userRole}
                                        allowedRoles={[role]}
                                        isLoading={isLoadingSession}
                                    />
                                }
                            >
                                <Route
                                    path={roleConfig.base}
                                    element={
                                        <DashboardLayout
                                            role={role}
                                            modules={modulePaths}
                                        />
                                    }
                                >
                                    <Route
                                        index
                                        element={
                                            role === "project_moderator"
                                                ? <AdminConsole section="projects" />
                                                : <Overview />
                                        }
                                    />

                                    {modulePaths.map((modulePath) => {
                                        const moduleName = modulePath.replace(/\/\*$/, "");
                                        const element = MODULES[modulePath];

                                        if (!element) {
                                            return null;
                                        }

                                        return (
                                            <Route
                                                key={`${role}-${modulePath}`}
                                                path={moduleName}
                                                element={element}
                                            />
                                        );
                                    })}
                                </Route>
                            </Route>
                        );
                    }
                )}

                {/* ================================
                    Entrée générale du tableau de bord
                ================================= */}

                <Route
                    path="/dashboard"
                    element={
                        <RedirectionEspace
                            currentUser={currentUser}
                            isLoading={isLoadingSession}
                        />
                    }
                />

                {/* ================================
                    Pages d'erreur
                ================================= */}

                <Route path="/401" element={<Unauthorized />} />
                <Route path="/403" element={<Forbidden />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="/500" element={<ServerError />} />

                <Route
                    path="*"
                    element={<Navigate to="/404" replace />}
                />
            </Routes>
        </Suspense>
    );
}
