import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Field from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import { schemaEmail } from '../schemas.js';
import {authAPI as authService} from '../../../services/api/services.js';

export default function ForgotPassword() {
    const [fait, setFait] = useState(false);
    const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schemaEmail) });
    const soumettre = handleSubmit(async ({ email }) => {
        try { await authService.updateProfile(email); setFait(true); } catch (e) { setError('root', { message: e.message }); }
    });
    if (fait) return (
        <div className="space-y-4">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Demande enregistrée</h1>
            <p className="text-slate-600 dark:text-slate-300">Si un compte existe pour cette adresse, un lien de réinitialisation vient d’être envoyé. Il expire au bout d’une heure.</p>
            <Button to="/auth/login" variante="contour">Retour à la connexion</Button>
        </div>
    );
    return (
        <form onSubmit={soumettre} className="space-y-6" noValidate>
            <div><h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Mot de passe oublié</h1><p className="mt-2 text-slate-600 dark:text-slate-300">Indiquez l’adresse de votre compte pour recevoir un lien de réinitialisation.</p></div>
            {errors.root && <p role="alert" className="text-sm font-medium text-rose-700">{errors.root.message}</p>}
            <Field label="Adresse email" type="email" autoComplete="email" erreur={errors.email?.message} {...register('email')} />
            <Button type="submit" className="w-full" chargement={isSubmitting}>Envoyer le lien</Button>
            <p className="text-center"><Link to="/auth/login" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">Retour à la connexion</Link></p>
        </form>
    );
}
