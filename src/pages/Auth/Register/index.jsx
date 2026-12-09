import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    HiOutlineUser,
    HiOutlineHeart,
    HiOutlineSparkles,
} from 'react-icons/hi';
import { useAuth } from '@/services/hooks/useAuth.js';
import { getApiError } from '@/services/api/api.js';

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
        cgu: false
    });

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const roles = [
        {
            id: 'user',
            label: 'Membre / Visiteur',
            desc: 'Explorez la plateforme, découvrez et suivez des projets.',
            icon: HiOutlineUser
        },
        {
            id: 'backer',
            label: 'Contributeur / Mécène',
            desc: 'Financez directement les créateurs et recevez des contreparties.',
            icon: HiOutlineHeart
        },
        {
            id: 'project_holder',
            label: 'Porteur de Projet',
            desc: 'Soumettez vos initiatives créatives et levez des fonds en FCFA.',
            icon: HiOutlineSparkles
        }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!formData.cgu) {
            setErrorMessage("Vous devez obligatoirement accepter la politique de confidentialité et les CGU.");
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
            cgu: formData.cgu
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
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 py-12 font-sans antialiased">
            <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">

                {/* En-tête */}
                <div className="text-center space-y-2">
                    <span className="bg-violet-500/10 text-violet-400 border border-violet-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block">
                        Création de Compte
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-black uppercase text-white">Rejoignez SunuTalent</h1>
                </div>

                {/* Choix des 3 profils */}
                <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-300 block">
                        Choisissez votre statut (Par défaut : Membre)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {roles.map((role) => {
                            const Icon = role.icon;
                            const isSelected = selectedRole === role.id;
                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => setSelectedRole(role.id)}
                                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-3 cursor-pointer ${
                                        isSelected
                                            ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg'
                                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <Icon size={20} className={isSelected ? 'text-violet-400' : 'text-slate-500'} />
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                            isSelected ? 'border-violet-500 bg-violet-600' : 'border-slate-700'
                                        }`}>
                                            {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase">{role.label}</p>
                                        <p className="text-[10px] text-slate-500 mt-1 leading-snug">{role.desc}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Formulaire complet */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Prénom, Nom & Genre */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Prénom *</label>
                            <input
                                type="text"
                                required
                                value={formData.firstName}
                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                placeholder="Modou"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Nom *</label>
                            <input
                                type="text"
                                required
                                value={formData.lastName}
                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                placeholder="Fall"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Genre</label>
                            <select
                                value={formData.genre}
                                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            >
                                <option value="Homme">Homme</option>
                                <option value="Femme">Femme</option>
                                <option value="Autre">Autre</option>
                            </select>
                        </div>
                    </div>

                    {/* Email & Téléphone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">E-mail *</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="modou@sentalenta.sn"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Téléphone (Wave / OM) *</label>
                            <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+221778901234"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                    </div>

                    {/* Date de Naissance & Adresse */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Date de Naissance</label>
                            <input
                                type="date"
                                value={formData.birthDate}
                                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Adresse / Quartier</label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="sampathe 2"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                    </div>

                    {/* Mots de Passe */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Mot de passe *</label>
                            <input
                                type="password"
                                required
                                minLength={8}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Confirmer mot de passe *</label>
                            <input
                                type="password"
                                required
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                placeholder="••••••••"
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-xs text-white outline-none focus:border-violet-600"
                            />
                        </div>
                    </div>

                    {/* Case à cocher Newsletter */}
                    <div className="pt-2 flex items-start gap-3">
                        <input
                            type="checkbox"
                            id="newsletter"
                            checked={formData.newsletter}
                            onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
                            className="mt-0.5 w-4 h-4 rounded border-slate-800 bg-slate-950 text-violet-600 cursor-pointer"
                        />
                        <label htmlFor="newsletter" className="text-xs text-slate-400 cursor-pointer">
                            Je souhaite recevoir la newsletter, les opportunités et les actualités de la communauté.
                        </label>
                    </div>

                    {/* Case à cocher CGU (Obligatoire) */}
                    <div className="flex items-start gap-3">
                        <input
                            type="checkbox"
                            id="cgu"
                            required
                            checked={formData.cgu}
                            onChange={(e) => setFormData({ ...formData, cgu: e.target.checked })}
                            className="mt-0.5 w-4 h-4 rounded border-slate-800 bg-slate-950 text-violet-600 cursor-pointer"
                        />
                        <label htmlFor="cgu" className="text-xs text-slate-400 cursor-pointer">
                            J'accepte la politique de confidentialité et les conditions générales d'utilisation (CGU). *
                        </label>
                    </div>

                    {errorMessage && (
                        <p className="text-xs font-semibold text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2.5">
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading || !formData.cgu}
                        className="w-full bg-violet-600 hover:bg-violet-500 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl transition-all disabled:opacity-50 cursor-pointer"
                    >
                        {isLoading ? 'Création en cours...' : 'Créer mon compte SunuTalent'}
                    </button>
                </form>

                <div className="text-center pt-2">
                    <p className="text-xs text-slate-500">
                        Déjà inscrit ?{' '}
                        <Link to="/auth/login" className="text-violet-400 font-bold hover:underline">
                            Se connecter
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}