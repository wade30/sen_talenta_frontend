import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    HiOutlineMail,
    HiOutlineLockClosed,
    HiOutlineEye,
    HiOutlineEyeOff,
} from 'react-icons/hi';

import { useAuth } from '@/services/hooks/useAuth.js';
import { getApiError } from '@/services/api/api.js';

const LABEL =
    'mb-1.5 block text-sm font-semibold text-[var(--st-ink)]';

export default function LoginForm() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (errorMessage) {
            setErrorMessage('');
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading) return;

        setErrorMessage('');
        setIsLoading(true);

        try {
            await login({
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });

            navigate('/', { replace: true });
        } catch (error) {
            setErrorMessage(
                getApiError(error) || 'Connexion impossible. Vérifiez vos identifiants.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4" aria-busy={isLoading}>
            {errorMessage && (
                <div
                    role="alert"
                    aria-live="polite"
                    className="rounded-[1rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-4 py-3 text-[12.5px] font-medium leading-relaxed text-[var(--st-terra-deep)]"
                >
                    {errorMessage}
                </div>
            )}

            {/* Adresse e-mail */}
            <div>
                <label htmlFor="login-email" className={LABEL}>
                    Adresse e-mail
                </label>

                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--st-muted)]">
                        <HiOutlineMail size={16} aria-hidden="true" />
                    </span>

                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        disabled={isLoading}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nom@exemple.com"
                        className="st-field !pl-10"
                    />
                </div>
            </div>

            {/* Mot de passe */}
            <div>
                <div className="flex items-center justify-between gap-3">
                    <label htmlFor="login-password" className={LABEL}>
                        Mot de passe
                    </label>

                    <Link
                        to="/auth/forgot-password"
                        className="mb-1.5 text-sm text-[var(--st-muted)] underline underline-offset-4 transition-colors hover:text-[var(--st-ink)]"
                    >
                        Mot de passe oublié ?
                    </Link>
                </div>

                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--st-muted)]">
                        <HiOutlineLockClosed size={16} aria-hidden="true" />
                    </span>

                    <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        disabled={isLoading}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Votre mot de passe"
                        className="st-field !pl-10 !pr-11"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        disabled={isLoading}
                        aria-label={
                            showPassword
                                ? 'Masquer le mot de passe'
                                : 'Afficher le mot de passe'
                        }
                        aria-pressed={showPassword}
                        className="absolute inset-y-0 right-0 flex items-center px-3.5 text-[var(--st-muted)] transition hover:text-[var(--st-terra)] disabled:cursor-not-allowed"
                    >
                        {showPassword ? (
                            <HiOutlineEyeOff size={16} aria-hidden="true" />
                        ) : (
                            <HiOutlineEye size={16} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Soumission */}
            <button
                type="submit"
                disabled={isLoading}
                className="st-btn st-btn--forest mt-2 w-full"
            >
                {isLoading ? (
                    <>
                        <span
                            aria-hidden="true"
                            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                        />
                        Connexion en cours…
                    </>
                ) : (
                    'Se connecter'
                )}
            </button>
        </form>
    );
}
