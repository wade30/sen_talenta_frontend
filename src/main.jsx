
import React from "react";
import ReactDOM from "react-dom/client";
import {
    QueryClient,
    QueryClientProvider,
} from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import { AuthProvider } from "./services/context/AuthContext.jsx";
import "./index.css";
import "./styles/v3.css";
import "./styles/talenta.css";

// Cache serveur : 60 secondes de fraîcheur.
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 60_000,

            retry: (failureCount, error) => {
                const status = error?.response?.status ?? error?.status;

                // Ne pas réessayer les erreurs client définitives.
                if ([400, 401, 403, 404, 422].includes(status)) {
                    return false;
                }

                // Au maximum deux nouvelles tentatives.
                return failureCount < 2;
            },

            refetchOnWindowFocus: false,
        },
    },
});

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <App />

                <Toaster
                    position="top-center"
                    toastOptions={{
                        duration: 4500,
                        style: {
                            borderRadius: "12px",
                            fontWeight: 600,
                        },
                    }}
                />
            </AuthProvider>
        </QueryClientProvider>
    </React.StrictMode>
);
