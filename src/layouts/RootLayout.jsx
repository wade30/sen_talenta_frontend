import "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

export default function RootLayout() {
    const location = useLocation();

    // Les espaces de tableau de bord ont leur propre layout.
    const isDashboard = location.pathname.startsWith("/dashboard");

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased selection:bg-blue-600 selection:text-white transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
            <ScrollRestoration />

            {!isDashboard && <Navbar />}

            <main className="flex flex-1 flex-col">
                <Outlet />
            </main>

            {!isDashboard && <Footer />}
        </div>
    );
}
