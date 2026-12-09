import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import {authAPI as authService} from '../../../services/api/services.js';

export default function VerifyEmail() {
    const [params] = useSearchParams();
    const token = params.get('token');
    const [etat, setEtat] = useState(token ? 'attente' : 'invalide');
    useEffect(() => {
        if (!token) return;
        authService.updateProfile(token).then(() => setEtat('ok')).catch(() => setEtat('invalide'));
    }, [token]);
    const contenu = {
        attente: ['Confirmation en cours…', null],
        ok: ['Adresse confirmée', 'Votre compte est actif. Vous pouvez vous connecter.'],
        invalide: ['Lien invalide ou expiré', 'Reconnectez-vous : nous pourrons vous renvoyer un nouveau lien.'],
    }[etat];
    return (
        <div className="space-y-4" role="status" aria-live="polite">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{contenu[0]}</h1>
            {contenu[1] && <p className="text-slate-600 dark:text-slate-300">{contenu[1]}</p>}
            {etat !== 'attente' && <Button to="/auth/login">Aller à la connexion</Button>}
        </div>
    );
}
