import { Outlet } from 'react-router-dom';
import Navbar from '../components/layouts/Navbar';
import Footer from '../components/layouts/Footer';

export default function PublicLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 transition-colors duration-300">
            {/* Navbar modulaire issue de components/layout/Navbar */}
            <Navbar />

            {/* Zone de contenu dynamique */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer modulaire issu de components/layout/Footer */}
            <Footer />
        </div>
    );
}