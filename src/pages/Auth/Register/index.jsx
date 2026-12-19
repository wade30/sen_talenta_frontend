import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FolderOpen, HandHeart, UserRound } from 'lucide-react';

import { useAuth } from '@/services/hooks/useAuth.js';
import { getApiError } from '@/services/api/api.js';

const LABEL =
    'mb-1.5 block text-sm font-semibold text-[var(--st-muted)]';

const ROLES = [
    {
        id: 'user',
        label: 'Membre / Visiteur',
        desc: 'Explorez la plateforme, découvrez et suivez des projets.',
        icon: UserRound,
    },
    {
        id: 'backer',
        label: 'Contributeur / Mécène',
        desc: 'Financez les créateurs et recevez des contreparties.',
        icon: HandHeart,
    },
    {
        id: 'project_holder',
        label: 'Porteur de projet',
        desc: 'Soumettez vos initiatives et levez des fonds en FCFA.',
        icon: FolderOpen,
    },
];

export default function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();

    // Rôle par défaut : 'user' (Utilisateur simple / Membre)
    const [selectedRole, setSelectedRole] = useState('user');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        genre: 'Autre',
        password: '',
        confirmPassword: '',
        birthDate: '',
        address: '',
        newsletter: false,
        cgu: false,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!formData.cgu) {
            setErrorMessage(
                'Vous devez obligatoirement accepter la politique de confidentialité et les CGU.'
            );
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setErrorMessage('Les mots de passe ne correspondent pas.');
            return;
        }

        setIsLoading(true);

        const payload = {
            email: formData.email,
            password: formData.password,
            password_confirm: formData.confirmPassword,
            first_name: formData.firstName,
            last_name: formData.lastName,
            genre: formData.genre,
            phone: formData.phone,
            account_type: selectedRole || 'user',
            birth_date: formData.birthDate || null,
            address: formData.address || '',
            newsletter: formData.newsletter,
            cgu: formData.cgu,
        };

        try {
            await register(payload);
            navigate('/auth');
        } catch (error) {
            // Utilisation unifiée du formateur d'erreur API
            setErrorMessage(getApiError(error));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h1 className="font-display text-[clamp(2rem,4vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--st-ink)]">
                Créer un compte
            </h1>

            <p className="mt-2 text-base leading-relaxed text-[var(--st-muted)]">
                Choisissez le profil qui correspond à votre usage de TALENTA.
            </p>

            {/* Choix du profil */}
            <fieldset className="mt-7">
                <legend className={LABEL}>Votre statut</legend>

                <div className="grid gap-2">
                    {ROLES.map((role) => {
                        const Icon = role.icon;
                        const isSelected = selectedRole === role.id;

                        return (
                            <button
                                key={role.id}
                                type="button"
                                onClick={() => setSelectedRole(role.id)}
                                aria-pressed={isSelected}
                                className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                                    isSelected
                                        ? 'border-[var(--st-forest)] bg-[var(--st-forest)] text-[var(--st-on-forest)]'
                                        : 'border-[var(--st-line)] bg-[var(--st-card)] text-[var(--st-ink)] hover:border-[var(--st-ink)]'
                                }`}
                            >
                                <Icon
                                    size={18}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                    className={`mt-0.5 shrink-0 ${
                                        isSelected
                                            ? 'text-[var(--st-sun)]'
                                            : 'text-[var(--st-terra)]'
                                    }`}
                                />

                                <span className="min-w-0">
                                    <span className="block text-base font-semibold leading-snug">
                                        {role.label}
                                    </span>
                                    <span
                                        className={`mt-0.5 block text-sm leading-snug ${
                                            isSelected
                                                ? 'text-[#fbf6e9]/65'
                                                : 'text-[var(--st-muted)]'
                                        }`}
                                    >
                                        {role.desc}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </fieldset>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="reg-prenom" className={LABEL}>
                            Prénom *
                        </label>
                        <input
                            id="reg-prenom"
                            type="text"
                            required
                            autoComplete="given-name"
                            value={formData.firstName}
                            onChange={(e) =>
                                setFormData({ ...formData, firstName: e.target.value })
                            }
                            placeholder="Modou"
                            className="st-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="reg-nom" className={LABEL}>
                            Nom *
                        </label>
                        <input
                            id="reg-nom"
                            type="text"
                            required
                            autoComplete="family-name"
                            value={formData.lastName}
                            onChange={(e) =>
                                setFormData({ ...formData, lastName: e.target.value })
                            }
                            placeholder="Fall"
                            className="st-field"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(6.5rem,8rem)]">
                    <div>
                        <label htmlFor="reg-email" className={LABEL}>
                            E-mail *
                        </label>
                        <input
                            id="reg-email"
                            type="email"
                            required
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="modou@exemple.sn"
                            className="st-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="reg-genre" className={LABEL}>
                            Genre
                        </label>
                        <select
                            id="reg-genre"
                            value={formData.genre}
                            onChange={(e) =>
                                setFormData({ ...formData, genre: e.target.value })
                            }
                            className="st-field cursor-pointer"
                        >
                            <option value="Homme">Homme</option>
                            <option value="Femme">Femme</option>
                            <option value="Autre">Autre</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor="reg-tel" className={LABEL}>
                        Téléphone (Wave / OM) *
                    </label>
                    <input
                        id="reg-tel"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+221 77 890 12 34"
                        className="st-field"
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="reg-naissance" className={LABEL}>
                            Date de naissance
                        </label>
                        <input
                            id="reg-naissance"
                            type="date"
                            value={formData.birthDate}
                            onChange={(e) =>
                                setFormData({ ...formData, birthDate: e.target.value })
                            }
                            className="st-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="reg-adresse" className={LABEL}>
                            Adresse / quartier
                        </label>
                        <input
                            id="reg-adresse"
                            type="text"
                            autoComplete="street-address"
                            value={formData.address}
                            onChange={(e) =>
                                setFormData({ ...formData, address: e.target.value })
                            }
                            placeholder="Sampathé 2"
                            className="st-field"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="reg-mdp" className={LABEL}>
                            Mot de passe *
                        </label>
                        <input
                            id="reg-mdp"
                            type="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                            placeholder="••••••••"
                            className="st-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="reg-mdp-confirme" className={LABEL}>
                            Confirmer *
                        </label>
                        <input
                            id="reg-mdp-confirme"
                            type="password"
                            required
                            minLength={8}
                            autoComplete="new-password"
                            value={formData.confirmPassword}
                            onChange={(e) =>
                                setFormData({ ...formData, confirmPassword: e.target.value })
                            }
                            placeholder="••••••••"
                            className="st-field"
                        />
                    </div>
                </div>

                <div className="space-y-3 border-t border-[var(--st-line)] pt-4">
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                        <input
                            type="checkbox"
                            checked={formData.newsletter}
                            onChange={(e) =>
                                setFormData({ ...formData, newsletter: e.target.checked })
                            }
                            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--st-forest)]"
                        />
                        <span className="text-sm leading-relaxed text-[var(--st-muted)]">
                            Je souhaite recevoir la newsletter, les opportunités et les
                            actualités de la communauté.
                        </span>
                    </label>

                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                        <input
                            type="checkbox"
                            id="cgu"
                            required
                            checked={formData.cgu}
                            onChange={(e) =>
                                setFormData({ ...formData, cgu: e.target.checked })
                            }
                            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--st-forest)]"
                        />
                        <span className="text-sm leading-relaxed text-[var(--st-muted)]">
                            J’accepte la politique de confidentialité et les conditions
                            générales d’utilisation (CGU). *
                        </span>
                    </label>
                </div>

                {errorMessage && (
                    <p
                        role="alert"
                        className="rounded-[1rem] border border-[var(--st-terra)]/35 bg-[var(--st-clay)] px-4 py-3 text-[12.5px] font-medium leading-relaxed text-[var(--st-terra-deep)]"
                    >
                        {errorMessage}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isLoading || !formData.cgu}
                    className="st-btn st-btn--forest w-full"
                >
                    {isLoading ? 'Création en cours…' : 'Créer mon compte'}
                </button>
            </form>

            <p className="mt-7 border-t border-[var(--st-line)] pt-5 text-center text-[13px] text-[var(--st-muted)]">
                Déjà inscrit ?{' '}
                <Link
                    to="/auth/login"
                    className="font-semibold text-[var(--st-ink)] underline decoration-[var(--st-terra)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--st-terra)]"
                >
                    Se connecter
                </Link>
            </p>
        </div>
    );
}
