import { Outlet, useLocation } from 'react-router-dom';

import Navbar from '../components/layouts/Navbar';
import Footer from '../components/layouts/Footer';
import ScrollToTop from '../components/layouts/ScrollToTop.jsx';

export default function PublicLayout() {
    const { pathname } = useLocation();

    return (
        <div className="talenta-site st-page flex min-h-dvh flex-col font-sans antialiased">
            <ScrollToTop />

            {/* Navbar modulaire issue de components/layouts/Navbar */}
            <Navbar />

            {/* Zone de contenu dynamique */}
            <main id="contenu" tabIndex={-1} className="flex-1">
                <div key={pathname} className={pathname === '/' ? 'talenta-route' : 'talenta-route talenta-fond-page st-interior'}>
                    <Outlet />
                </div>
            </main>

            {/* Footer modulaire issu de components/layouts/Footer */}
            <Footer />
        </div>
    );
}
