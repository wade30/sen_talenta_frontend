
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes.jsx";
import ErrorBoundary from "./components/layouts/ErrorBoundary.jsx";
import MotifsAmbiants from "./components/layouts/MotifsAmbiants.jsx";
import { useAuthContext } from "./services/context/AuthContext.jsx";

export default function App() {
    const { user, loading } = useAuthContext();

    return (
        <MotifsAmbiants>
            <ErrorBoundary>
                <BrowserRouter>
                    <AppRoutes
                        currentUser={user}
                        isLoadingSession={loading}
                    />
                </BrowserRouter>
            </ErrorBoundary>
        </MotifsAmbiants>
    );
}
