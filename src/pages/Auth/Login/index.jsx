import { Link } from 'react-router-dom';

import LoginForm from './LoginForm';
import SocialLogin from './SocialLogin';

export default function Login() {
    return (
        <div>
            <h1 className="font-display text-[clamp(2rem,4vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--st-ink)]">
                Se connecter
            </h1>

            <p className="mt-2 text-base leading-relaxed text-[var(--st-muted)]">
                Retrouvez vos projets et vos candidatures.
            </p>

            <SocialLogin />

            <div className="my-7 flex items-center gap-4">
                <span aria-hidden="true" className="h-px flex-1 bg-[var(--st-line)]" />
                <span className="text-sm text-[var(--st-muted)]">
                    Ou avec votre adresse e-mail
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-[var(--st-line)]" />
            </div>

            <LoginForm />

            <p className="mt-7 border-t border-[var(--st-line)] pt-5 text-center text-[13px] text-[var(--st-muted)]">
                Pas encore de compte ?{' '}
                <Link
                    to="/auth/register"
                    className="font-semibold text-[var(--st-ink)] underline decoration-[var(--st-terra)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--st-terra)]"
                >
                    S’inscrire gratuitement
                </Link>
            </p>
        </div>
    );
}
