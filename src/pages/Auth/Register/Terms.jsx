import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms({ accepted, onToggle }) {
    return (
        <div className="flex items-start gap-3 font-sans antialiased">
            <input
                type="checkbox"
                id="terms"
                required
                checked={accepted}
                onChange={(e) => onToggle(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-800 bg-slate-950 text-violet-600 focus:ring-violet-500 accent-violet-600 cursor-pointer shrink-0 transition-colors"
            />
            <label htmlFor="terms" className="text-xs text-slate-400 font-medium leading-relaxed cursor-pointer select-none">
                J'accepte les{' '}
                <Link to="/legal" className="text-violet-400 font-bold hover:text-violet-300 underline underline-offset-2 transition-colors">
                    Conditions Générales d'Utilisation
                </Link>{' '}
                et la{' '}
                <Link to="/privacy" className="text-violet-400 font-bold hover:text-violet-300 underline underline-offset-2 transition-colors">
                    Politique de Confidentialité
                </Link>{' '}
                de SENTALENTA.
            </label>
        </div>
    );
}