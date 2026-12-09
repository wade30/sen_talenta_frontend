import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OTPForm({ email }) {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const inputsRef = useRef([]);
    const navigate = useNavigate();

    const handleChange = (index, value) => {
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Passer automatiquement au champ suivant
        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Retour arrière si la case est vide
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length < 6) return;

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            // Validation réussie, redirection vers la réinitialisation
            navigate('/auth/reset-password', { state: { email, verifiedCode: code } });
        }, 1200);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-center gap-2 sm:gap-3">
                {otp.map((digit, idx) => (
                    <input
                        key={idx}
                        ref={(el) => (inputsRef.current[idx] = el)}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-10 h-12 sm:w-12 sm:h-14 bg-slate-950 border border-slate-800 rounded-xl text-center text-lg font-black text-amber-500 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                    />
                ))}
            </div>

            <button
                type="submit"
                disabled={isLoading || otp.join('').length < 6}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-500/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {isLoading ? 'Vérification...' : 'Valider le code'}
            </button>

            <div className="text-center text-[11px] text-slate-400 font-medium">
                Vous n'avez rien reçu ?{' '}
                <button
                    type="button"
                    onClick={() => alert('Nouveau code envoyé !')}
                    className="text-amber-500 font-bold hover:underline bg-transparent border-none cursor-pointer"
                >
                    Renvoyer un code
                </button>
            </div>
        </form>
    );
}