import { Link, Outlet, useMatch } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';

import Logo from '../components/ui/Logo.jsx';
import ScrollToTop from '../components/layouts/ScrollToTop.jsx';

export default function AuthLayout() {
    const inscription = Boolean(useMatch('/auth/register'));

    return (
        <div className={`st-page st-interior st-auth min-h-dvh ${inscription
            ? 'talenta-auth--register'
            : 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
        }`}>
            <ScrollToTop />

            {inscription ? (
                <aside className="st-auth-wax bande-wax" aria-hidden="true">
                    <div className="motif-wax st-auth-wax__pagne" />
                </aside>
            ) : (
                <aside className="hidden overflow-hidden bg-[var(--st-forest)] lg:sticky lg:top-0 lg:block lg:h-dvh lg:self-start" aria-hidden="true">
                    <img
                        src="/img/editorial/couture-medina.webp"
                        alt=""
                        width="1440"
                        height="960"
                        className="size-full object-cover object-[50%_43%]"
                        decoding="async"
                    />
                </aside>
            )}

            <main className="talenta-auth__main talenta-tisse mx-auto flex min-h-dvh w-full min-w-0 max-w-2xl flex-col">
                <header className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-[var(--st-line)] pb-5">
                    <Logo />
                    <Link
                        to="/"
                        className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-[var(--st-muted)] underline-offset-4 hover:text-[var(--st-ink)] hover:underline"
                    >
                        <HiOutlineArrowLeft size={15} aria-hidden="true" />
                        Accueil
                    </Link>
                </header>

                <div className="talenta-auth__form mx-auto my-auto w-full min-w-0 max-w-md">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
