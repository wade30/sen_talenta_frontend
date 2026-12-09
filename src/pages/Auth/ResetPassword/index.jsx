import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Field from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import { schemaNouveauMdp } from '../schemas.js';
import {authAPI as authService} from '../../../services/api/services.js';

export default function ResetPassword() {
    const [params] = useSearchParams();
    const token = params.get('token');
    const [fait, setFait] = useState(false);
    const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schemaNouveauMdp) });
    const soumettre = handleSubmit(async ({ password }) => {
        try { await authService.updateProfile({ token, password }); setFait(true); } catch (e) { setError('root', { message: e.message }); }
    });
    if (!token && !fait) return (
        <div className="space-y-4"><h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Lien invalide</h1><p className="text-slate-600 dark:text-slate-300">Ce lien est incomplet ou a expiré. Demandez-en un nouveau.</p><Button to="/auth/forgot-password">Demander un nouveau lien</Button></div>
    );
    if (fait) return (
        <div className="space-y-4"><h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Mot de passe mis à jour</h1><Button to="/auth/login">Se connecter</Button></div>
    );
    return (
        <form onSubmit={soumettre} className="space-y-6" noValidate>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Nouveau mot de passe</h1>
            {errors.root && <p role="alert" className="text-sm font-medium text-rose-700">{errors.root.message}</p>}
            <Field label="Nouveau mot de passe" type="password" autoComplete="new-password" aide="10 caractères minimum, avec majuscule, minuscule et chiffre." erreur={errors.password?.message} {...register('password')} />
            <Field label="Confirmer" type="password" autoComplete="new-password" erreur={errors.confirmation?.message} {...register('confirmation')} />
            <Button type="submit" className="w-full" chargement={isSubmitting}>Enregistrer</Button>
            <p className="text-center"><Link to="/auth/login" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">Annuler</Link></p>
        </form>
    );
}
