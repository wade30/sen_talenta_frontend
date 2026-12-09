import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    HiOutlineMail,
    HiOutlineLockClosed,
    HiOutlineEye,
    HiOutlineEyeOff,
} from "react-icons/hi";

import { useAuth } from "@/services/hooks/useAuth.js";
import { getApiError } from "@/services/api/api.js";

export default function LoginForm() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (errorMessage) {
            setErrorMessage("");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading) return;

        setErrorMessage("");
        setIsLoading(true);

        try {
            await login({
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });

            navigate("/", { replace: true });
        } catch (error) {
            setErrorMessage(
                getApiError(error) ||
                "Connexion impossible. Vérifiez vos identifiants."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 font-sans antialiased"
            aria-busy={isLoading}
        >
            {errorMessage && (
                <div
                    role="alert"
                    aria-live="polite"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700"
                >
                    {errorMessage}
                </div>
            )}

            {/* Adresse e-mail */}
            <div className="space-y-1.5">
                <label
                    htmlFor="login-email"
                    className="text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                    Adresse e-mail
                </label>

                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <HiOutlineMail size={18} aria-hidden="true" />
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
                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                </div>
            </div>

            {/* Mot de passe */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                    <label
                        htmlFor="login-password"
                        className="text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                        Mot de passe
                    </label>

                    <Link
                        to="/auth/forgot-password"
                        className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                        Mot de passe oublié ?
                    </Link>
                </div>

                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <HiOutlineLockClosed
                            size={18}
                            aria-hidden="true"
                        />
                    </span>

                    <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        disabled={isLoading}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Votre mot de passe"
                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-10 pr-12 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword((previous) => !previous)
                        }
                        disabled={isLoading}
                        aria-label={
                            showPassword
                                ? "Masquer le mot de passe"
                                : "Afficher le mot de passe"
                        }
                        aria-pressed={showPassword}
                        className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 transition hover:text-blue-700 disabled:cursor-not-allowed"
                    >
                        {showPassword ? (
                            <HiOutlineEyeOff size={18} aria-hidden="true" />
                        ) : (
                            <HiOutlineEye size={18} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Soumission */}
            <button
                type="submit"
                disabled={isLoading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isLoading ? (
                    <>
                        <span
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                        />
                        <span>Connexion en cours...</span>
                    </>
                ) : (
                    "Se connecter"
                )}
            </button>
        </form>
    );
}
